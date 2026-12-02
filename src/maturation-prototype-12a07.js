/* 12A.07.04 — Protótipo isolado. Não concede segurança sanitária, validade ou prontidão para consumo. */
(function(global){
  'use strict';
  const statuses=Object.freeze({scienceValidated:false,safetyValidation:false,legalApproval:false,operationalUse:false,recipeApproved:false});
  const forbidden=Object.freeze(['predictedAw','predictedPh','validatedShelfLife','safeToEat','automatedDryingCompletion','microbiologicalSafety','legalCompliance','botulismControl','validatedLethality']);
  const units=Object.freeze({mass_g:'g',air_temperature_C:'°C',air_RH_percent:'%',thickness_mm:'mm',aw:'adimensional',pH:'adimensional',water_phase_salt_percent:'%',core_temperature_C:'°C'});
  const finitePositive=n=>typeof n==='number'&&Number.isFinite(n)&&n>0;
  function percentLoss(initialMassG,currentMassG){
    if(!finitePositive(initialMassG)||!finitePositive(currentMassG))return null;
    if(currentMassG>initialMassG)return null; // ganho de massa é evento válido, mas não tratar como "perda"
    return Math.round((initialMassG-currentMassG)/initialMassG*10000)/100;
  }
  function validateRow(row){
    if(!row||typeof row!=='object')return false;
    if(!Object.prototype.hasOwnProperty.call(units,row.parameter))return false;
    if(row.value!==null&&!(typeof row.value==='number'&&Number.isFinite(row.value)))return false;
    if(row.value!==null){
      if(['mass_g','thickness_mm'].includes(row.parameter)&&row.value<=0)return false;
      if(row.parameter==='aw'&&(row.value<=0||row.value>1))return false;
      if(row.parameter==='air_RH_percent'&&(row.value<0||row.value>100))return false;
    }
    if(row.parameter==='aw'&&row.value!==null&&(!row.samplingPosition||!row.method||!row.instrumentId))return false;
    return true;
  }
  function buildReport(input){
    if(!input||typeof input!=='object')throw new TypeError('Informe dados documentais do lote');
    if(!/^[A-Za-z0-9._-]{1,80}$/.test(String(input.batchId||'')))throw new TypeError('Identificador inválido');
    if(!/^F0[1-8]$/.test(String(input.productFamilyId||'')))throw new TypeError('Família não reconhecida');
    const readings=Array.isArray(input.measurements)?input.measurements.slice():[];
    if(readings.length>500)throw new RangeError('Excesso de medições na visualização');
    if(!readings.every(validateRow))throw new TypeError('Medição inválida ou sem rastreabilidade');
    const initial=finitePositive(input.initialMassG)?input.initialMassG:null;
    const actual=readings.filter(x=>x.parameter==='mass_g'&&x.value!==null&&x.recordSource!=='inferred');
    const last=actual.length?actual[actual.length-1]:null;
    const loss=initial!==null&&last?percentLoss(initial,last.value):null;
    const measured=p=>readings.some(x=>x.parameter===p&&x.value!==null&&x.recordSource!=='inferred');
    const missing=[];
    if(!measured('aw'))missing.push('aw não medida: avaliação desta barreira pendente');
    if(!measured('pH'))missing.push('pH não medido: acidificação não verificada');
    if(!measured('water_phase_salt_percent'))missing.push('Sal na fase aquosa não medido: composição pendente');
    if(!measured('core_temperature_C'))missing.push('Temperatura do núcleo não medida: tratamento térmico não verificado quando aplicável');
    return {batchId:input.batchId,productFamilyId:input.productFamilyId,readingsCount:readings.length,lossPercent:loss,measurementGaps:missing,reviewState:'não verificado — uso operacional bloqueado',statuses:{...statuses}};
  }
  const api=Object.freeze({stage:'12A.07.04',percentLoss,validateRow,buildReport,forbiddenComputedFields:forbidden,statuses});
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  if(global&&typeof global==='object')global.CharcutariaMaturationPrototype=api;
})(typeof window!=='undefined'?window:null);

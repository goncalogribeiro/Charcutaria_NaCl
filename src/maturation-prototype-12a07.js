/* 12A.07.05: protótipo documental isolado, sem liberação sanitária. */
(function(global){
'use strict';
const statuses=Object.freeze({scienceValidated:false,safetyValidation:false,legalApproval:false,operationalUse:false,recipeApproved:false});
const forbidden=Object.freeze(['predictedAw','predictedPh','validatedShelfLife','safeToEat','automatedDryingCompletion','microbiologicalSafety','legalCompliance','botulismControl','validatedLethality']);
const families=Object.freeze(['F01','F02','F03','F04','F05','F06','F07','F08']);
const units=Object.freeze({mass_g:'g',air_temperature_C:'°C',air_RH_percent:'%',air_velocity_m_s:'m/s',thickness_mm:'mm',aw:'adimensional',pH:'adimensional',moisture_percent:'%',nacl_percent:'%',water_phase_salt_percent:'%',core_temperature_C:'°C',microbiological_result:'qualitativo'});
const provenance=Object.freeze(['manual','instrument','laboratory','third_party']);
const positions=Object.freeze(['ambient','surface','core','whole_sample','not_applicable','unknown']);
const qualifiers=Object.freeze(['numeric','not_detected','less_than_loq','not_measured']);
const finitePositive=n=>typeof n==='number'&&Number.isFinite(n)&&n>0;
function realDate(s){
if(typeof s!=='string')return false;
const found=/^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d):(\d\d)(?:\.\d+)?(Z|([+-])(\d\d):(\d\d))$/.exec(s);
if(!found||!Number.isFinite(Date.parse(s)))return false;
const year=Number(found[1]),month=Number(found[2]),day=Number(found[3]);
const hour=Number(found[4]),minute=Number(found[5]),second=Number(found[6]);
if(year<1970||month<1||month>12||day<1||day>31||hour>23||minute>59||second>59)return false;
const leap=(year%4===0&&year%100!==0)||year%400===0;
const monthLength=[31,leap?29:28,31,30,31,30,31,31,30,31,30,31][month-1];
if(day>monthLength)return false;
if(found[7]!=='Z'){const oh=Number(found[9]),om=Number(found[10]);if(oh>14||om>59||(oh===14&&om!==0))return false;}
return true;
}
const nonblank=s=>typeof s==='string'&&s.trim().length>0&&s.length<=160;
function percentLoss(initialMassG,currentMassG){
if(!finitePositive(initialMassG)||!finitePositive(currentMassG)||currentMassG>initialMassG)return null;
return Math.round((initialMassG-currentMassG)/initialMassG*10000)/100;
}
function validateRow(row){
if(!row||typeof row!=='object'||Array.isArray(row))return false;
if(!Object.prototype.hasOwnProperty.call(units,row.parameter))return false;
if(!provenance.includes(row.recordSource)||!realDate(row.measuredAt))return false;
if(!positions.includes(row.samplingPosition)||!nonblank(row.instrumentId)||!nonblank(row.method))return false;
if(row.unit!==units[row.parameter])return false;
const q=row.detectionQualifier;
if(!qualifiers.includes(q))return false;
if(q==='numeric'&&!(typeof row.value==='number'&&Number.isFinite(row.value)))return false;
if(q!=='numeric'&&row.value!==null)return false;
if(q==='not_measured')return false; // ausência representada como lacuna, não como medição
if(q!=='numeric')return row.parameter==='microbiological_result'; // não converter ND ou <LOQ em número
const v=row.value;
if(['mass_g','thickness_mm'].includes(row.parameter)&&v<=0)return false;
if(row.parameter==='aw'&&(v<=0||v>1))return false;
if(['air_RH_percent','moisture_percent','nacl_percent','water_phase_salt_percent'].includes(row.parameter)&&(v<0||v>100))return false;
if(row.parameter==='pH'&&(v<0||v>14))return false;
if(row.parameter==='air_velocity_m_s'&&v<0)return false;
if(row.parameter==='microbiological_result')return false; // resultado microbiológico exige representação própria
if(['aw','pH','moisture_percent','nacl_percent','water_phase_salt_percent','core_temperature_C'].includes(row.parameter)&&['unknown','not_applicable'].includes(row.samplingPosition))return false;
if(row.parameter==='aw'&&row.samplingPosition==='ambient')return false;
if(row.recordSource==='manual'&&['aw','pH','moisture_percent','nacl_percent','water_phase_salt_percent'].includes(row.parameter))return false;
return true;
}
function buildReport(input){
if(!input||typeof input!=='object'||Array.isArray(input))throw new TypeError('Informe dados documentais do lote');
if(typeof input.batchId!=='string'||!/^[A-Za-z0-9._-]{1,80}$/.test(input.batchId))throw new TypeError('Identificador de lote inválido');
if(!families.includes(input.productFamilyId))throw new TypeError('Família documental não reconhecida');
if(input.initialMassG!==null&&input.initialMassG!==undefined&&!finitePositive(input.initialMassG))throw new TypeError('Massa inicial inválida');
if(input.startedAt!==null&&input.startedAt!==undefined&&!realDate(input.startedAt))throw new TypeError('Data inicial inválida');
if(input.measurements!==undefined&&!Array.isArray(input.measurements))throw new TypeError('Medições devem ser lista');
const readings=(input.measurements||[]).slice();
if(input.pieceId!==undefined&&(typeof input.pieceId!=='string'||!/^[A-Za-z0-9._-]{1,80}$/.test(input.pieceId)))throw new TypeError('Identificação da peça inválida');
if(input.initialMassG!==null&&input.initialMassG!==undefined&&!(typeof input.pieceId==='string'&&/^[A-Za-z0-9._-]{1,80}$/.test(input.pieceId)))throw new TypeError('Vincule a massa inicial a uma peça identificada');
if(input.initialMassG!==null&&input.initialMassG!==undefined&&!realDate(input.initialMeasuredAt))throw new TypeError('Data e hora da massa inicial são obrigatórias');
if(input.initialMassG!==null&&input.initialMassG!==undefined&&!nonblank(input.initialInstrumentId))throw new TypeError('Instrumento da massa inicial é obrigatório');
if(input.initialMassG!==null&&input.initialMassG!==undefined&&!nonblank(input.initialMethod))throw new TypeError('Método da massa inicial é obrigatório');
if(readings.length>500)throw new RangeError('Excesso de medições');
if(!readings.every(validateRow))throw new TypeError('Medição inválida ou sem rastreabilidade');
if(readings.some(x=>x.parameter==='mass_g'&&x.pieceId!==input.pieceId))throw new TypeError('Pesagens pertencem a peças diferentes ou não identificadas');
if(input.initialMassG!==null&&input.initialMassG!==undefined&&readings.some(x=>x.parameter==='mass_g'&&Date.parse(x.measuredAt)<Date.parse(input.initialMeasuredAt)))throw new TypeError('Pesagem atual anterior à medição da massa inicial');
const massReadings=readings.filter(x=>x.parameter==='mass_g'&&x.detectionQualifier==='numeric');
const massDates=new Set();
for(const reading of massReadings){const instant=Date.parse(reading.measuredAt);if(massDates.has(instant))throw new TypeError('Pesagens duplicadas no mesmo instante: reconciliação documental necessária');massDates.add(instant);}
if(input.initialMassG!==null&&input.initialMassG!==undefined&&massReadings.some(x=>Date.parse(x.measuredAt)===Date.parse(input.initialMeasuredAt)&&x.value!==input.initialMassG))throw new TypeError('Massa inicial e medição corrente contraditórias no mesmo instante');
massReadings.sort((a,b)=>Date.parse(a.measuredAt)-Date.parse(b.measuredAt));
if(input.startedAt&&massReadings.some(x=>Date.parse(x.measuredAt)<Date.parse(input.startedAt)))throw new TypeError('Pesagem anterior ao início do lote');
if(input.startedAt&&input.initialMassG!==null&&input.initialMassG!==undefined&&Date.parse(input.initialMeasuredAt)<Date.parse(input.startedAt))throw new TypeError('Massa inicial anterior ao início do lote');
const last=massReadings.length?massReadings[massReadings.length-1]:null;
const initial=input.initialMassG===undefined?null:input.initialMassG;
const loss=initial!==null&&last?percentLoss(initial,last.value):null;
const measured=p=>readings.some(x=>x.parameter===p&&x.detectionQualifier==='numeric');
const gaps=[];
if(!measured('aw'))gaps.push('aw não medida: barreira não verificada');
if(!measured('pH'))gaps.push('pH não medido: barreira não verificada');
if(!measured('water_phase_salt_percent'))gaps.push('Sal na fase aquosa não medido: composição não verificada');
if(!measured('core_temperature_C'))gaps.push('Temperatura do núcleo não medida: tratamento térmico não verificado, quando aplicável');
return {batchId:input.batchId,pieceId:input.pieceId||null,productFamilyId:input.productFamilyId,readingsCount:readings.length,lossPercent:loss,measurementGaps:gaps,reviewState:'não verificado — uso operacional bloqueado',statuses:{...statuses}};
}
const api=Object.freeze({stage:'12A.07.08',percentLoss,validateRow,buildReport,forbiddenComputedFields:forbidden,statuses});
if(typeof module!=='undefined'&&module.exports)module.exports=api;
if(global&&typeof global==='object')global.CharcutariaMaturationPrototype=api;
})(typeof window!=='undefined'?window:null);

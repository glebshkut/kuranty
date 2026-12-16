export const VIDEO_ID='nfN9muBmSIk';
export const MIDNIGHT_SECOND=60;
export function scheduleFor(target,now){
 if(!Number.isFinite(target))throw Error('Выберите дату и время тестовой полуночи.');
 const start=target-MIDNIGHT_SECOND*1000;
 if(start<now+1000)throw Error('Полночь должна быть минимум через 61 секунду: видео длится минуту до метки.');
 return {target,start};
}
export const testMidnight=now=>Math.ceil((now+90000)/1000)*1000;

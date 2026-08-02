function updateClock() {
    const now = new Date();
    
    let hrs = now.getHours();
    let mins = now.getMinutes();
    let secs = now.getSeconds();
    hrs = hrs < 10 ? '0' + hrs : hrs;
    mins = mins < 10 ? '0' + mins : mins;
    secs = secs < 10 ? '0' + secs : secs;
    document.getElementById('hours').innerText = hrs;
    document.getElementById('minutes').innerText = mins;
    document.getElementById('seconds').innerText = secs;
}
setInterval(updateClock, 1000);
updateClock();
let measuredMillis = 0;

function callByInterval(func, interval) {
  if (millis() > measuredMillis + interval) {
    measuredMillis = millis();
    func();
  }
}

export default callByInterval;

function updateHourglass(target, now, diff) {
  const topSand = document.getElementById("top-sand");
  const bottomSand = document.getElementById("bottom-sand");
  const stream = document.querySelector(".sand-stream");
  const grains = document.querySelectorAll(".falling-grain");

  let startTime;
  if (target.windowStart) {
    const [hours, minutes] = target.windowStart.split(":").map(Number);
    startTime = new Date(target.target);
    startTime.setHours(0, 0, 0, 0);
    startTime.setMinutes(hours * 60 + minutes);
    if (startTime >= target.target) {
      startTime = new Date(target.target.getTime() - 24 * 60 * 60 * 1000);
    }
  } else {
    startTime = new Date(target.target.getTime() - 24 * 60 * 60 * 1000);
  }

  const duration = target.target.getTime() - startTime.getTime();
  const progress = diff < 0
    ? 1
    : Math.max(0, Math.min(1, 1 - diff / duration));

  topSand.setAttribute("y", String(22 + 115 * progress));
  topSand.setAttribute("height", String(115 * (1 - progress)));
  bottomSand.setAttribute("y", String(278 - 131 * progress));
  bottomSand.setAttribute("height", String(131 * progress));

  const isRunning = progress < 1;
  stream.style.opacity = isRunning ? "1" : "0";
  grains.forEach((grain) => {
    grain.style.opacity = isRunning ? "1" : "0";
  });
}

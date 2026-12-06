export function updatePointerEffects(event, intensity = 14) {
  const bounds = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;

  event.currentTarget.style.setProperty("--tilt-x", `${(0.5 - y) * intensity}deg`);
  event.currentTarget.style.setProperty("--tilt-y", `${(x - 0.5) * intensity}deg`);
  event.currentTarget.style.setProperty("--shine-x", `${x * 100}%`);
  event.currentTarget.style.setProperty("--shine-y", `${y * 100}%`);
}

export function resetPointerEffects(event) {
  event.currentTarget.style.setProperty("--tilt-x", "0deg");
  event.currentTarget.style.setProperty("--tilt-y", "0deg");
}


export function cropOutMenuFromCanvas(canvas: HTMLCanvasElement): HTMLCanvasElement {
  const croppedCanvas = document.createElement("canvas");
  const croppedContext = croppedCanvas.getContext("2d");
  if (!croppedContext) throw new Error("Failed to get 2D context for cropped canvas.");

  const menuHeight = 156;

  croppedCanvas.width = canvas.width;
  croppedCanvas.height = canvas.height - menuHeight;

  // Draw the cropped portion of the original canvas onto the new canvas
  croppedContext.drawImage(canvas, 0, 0, canvas.width, canvas.height - menuHeight, 0, 0, canvas.width, canvas.height - menuHeight);

  return croppedCanvas;
}

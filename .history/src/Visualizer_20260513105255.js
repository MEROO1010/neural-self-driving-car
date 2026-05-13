export class Visualizer {
    static drawNetwork(ctx, network) {
        const margin = 50;
        const left = margin;
        const top = margin;
        const width = ctx.canvas.width - margin * 2;
        const height = ctx.canvas.height - margin * 2;
        const nodeRadius = 18;

        const { inputNodes, hiddenNodes, outputNodes } = network;

        const drawNode = (x, y, index, layer) => {
            const nodeValue = 0; // Placeholder for node value
            const color = nodeValue > 0 ? "rgba(0, 255, 0, 0.5)" : "rgba(255, 0, 0, 0.5)";

            ctx.beginPath();
            ctx.arc(x, y, nodeRadius, 0, Math.PI * 2);
            ctx.fillStyle = color;
            ctx.fill();
            ctx.strokeStyle = "black";
            ctx.stroke();

            ctx.fillStyle = "black";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.font = "12px Arial";
            ctx.fillText(nodeValue.toFixed(2), x, y);
        };

        const drawConnection = (fromX, fromY, toX, toY, weight) => {
            const color = weight > 0 ? "rgba(0, 255, 0, 0.5)" : "rgba(255, 0, 0, 0.5)";
            const lineWidth = Math.abs(weight) * 2;

            ctx.beginPath();
            ctx.moveTo(fromX, fromY);
            ctx.lineTo(toX, toY);
            ctx.strokeStyle = color;
            ctx.lineWidth = lineWidth;
            ctx.stroke();
        };

        const inputLayerX = left;
        const hiddenLayerX = left + width / 3;
        const outputLayerX = left + (2 * width) / 3;

        const inputLayerY = top + (height - (inputNodes - 1) * 60) / 2;
        const hiddenLayerY = top + (height - (hiddenNodes - 1) * 60) / 2;
        const outputLayerY = top + (height - (outputNodes - 1) * 60) / 2;

        for (let i = 0; i < inputNodes; i++) {
            const y = inputLayerY + i * 60;
            drawNode(inputLayerX, y, i, 0);
        }

        for (let i = 0; i < hiddenNodes; i++) {
            const y = hiddenLayerY + i * 60;
            drawNode(hiddenLayerX, y, i, 1);
        }

        for (let i = 0; i < outputNodes; i++) {
            const y = outputLayerY + i * 60;
            drawNode(outputLayerX, y, i, 2);
        }

        for (let i = 0; i < inputNodes; i++) {
            for (let j = 0; j < hiddenNodes; j++) {
                const fromX = inputLayerX;
                const fromY = inputLayerY + i * 60;
                const toX = hiddenLayerX;
                const toY = hiddenLayerY + j * 60;
                const weight = network.weightsInputHidden[i][j];
                drawConnection(fromX, fromY, toX, toY, weight);
            }
        }

        for (let i = 0; i < hiddenNodes; i++) {
            for (let j = 0; j < outputNodes; j++) {
                const fromX = hiddenLayerX;
                const fromY = hiddenLayerY + i * 60;
                const toX = outputLayerX;
                const toY = outputLayerY + j * 60;
                const weight = network.weightsHiddenOutput[i][j];
                drawConnection(fromX, fromY, toX, toY, weight);
            }
        }
    }
}
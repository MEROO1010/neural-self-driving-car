export class NeuralNetwork {
    constructor(inputNodes, hiddenNodes, outputNodes) {
        this.inputNodes = inputNodes;
        this.hiddenNodes = hiddenNodes;
        this.outputNodes = outputNodes;

        // Initialize weights with random values between -1 and 1
        this.weightsInputHidden = this.randomMatrix(this.inputNodes, this.hiddenNodes);
        this.weightsHiddenOutput = this.randomMatrix(this.hiddenNodes, this.outputNodes);

        // Initialize biases
        this.biasHidden = new Array(this.hiddenNodes).fill(0).map(() => Math.random() * 2 - 1);
        this.biasOutput = new Array(this.outputNodes).fill(0).map(() => Math.random() * 2 - 1);

        this.learningRate = 0.1;
    }

    randomMatrix(rows, cols) {
        return Array.from({ length: rows }, () =>
            Array.from({ length: cols }, () => Math.random() * 2 - 1)
        );
    }

    sigmoid(x) {
        return 1 / (1 + Math.exp(-x));
    }

    feedForward(inputArray) {
        // Calculate hidden layer outputs
        const hiddenOutputs = new Array(this.hiddenNodes).fill(0);
        for (let h = 0; h < this.hiddenNodes; h++) {
            let sum = 0;
            for (let i = 0; i < this.inputNodes; i++) {
                sum += inputArray[i] * this.weightsInputHidden[i][h];
            }
            hiddenOutputs[h] = this.sigmoid(sum + this.biasHidden[h]);
        }

        // Calculate final outputs
        const outputs = new Array(this.outputNodes).fill(0);
        for (let o = 0; o < this.outputNodes; o++) {
            let sum = 0;
            for (let h = 0; h < this.hiddenNodes; h++) {
                sum += hiddenOutputs[h] * this.weightsHiddenOutput[h][o];
            }
            outputs[o] = this.sigmoid(sum + this.biasOutput[o]);
        }

        return outputs;
    }

    mutate(rate) {
        const mutateValue = (val) => {
            if (Math.random() < rate) {
                return val + (Math.random() * 2 - 1) * 0.5;
            }
            return val;
        };

        this.weightsInputHidden = this.weightsInputHidden.map(row =>
            row.map(mutateValue)
        );
        this.weightsHiddenOutput = this.weightsHiddenOutput.map(row =>
            row.map(mutateValue)
        );
        this.biasHidden = this.biasHidden.map(mutateValue);
        this.biasOutput = this.biasOutput.map(mutateValue);
    }

    crossover(partner) {
        const child = new NeuralNetwork(this.inputNodes, this.hiddenNodes, this.outputNodes);

        // Crossover weights
        child.weightsInputHidden = this.weightsInputHidden.map((row, i) =>
            row.map((val, j) =>
                Math.random() < 0.5 ? val : partner.weightsInputHidden[i][j]
            )
        );
        child.weightsHiddenOutput = this.weightsHiddenOutput.map((row, i) =>
            row.map((val, j) =>
                Math.random() < 0.5 ? val : partner.weightsHiddenOutput[i][j]
            )
        );

        // Crossover biases
        child.biasHidden = this.biasHidden.map((val, i) =>
            Math.random() < 0.5 ? val : partner.biasHidden[i]
        );
        child.biasOutput = this.biasOutput.map((val, i) =>
            Math.random() < 0.5 ? val : partner.biasOutput[i]
        );

        return child;
    }

    serialize() {
        return {
            inputNodes: this.inputNodes,
            hiddenNodes: this.hiddenNodes,
            outputNodes: this.outputNodes,
            weightsInputHidden: this.weightsInputHidden,
            weightsHiddenOutput: this.weightsHiddenOutput,
            biasHidden: this.biasHidden,
            biasOutput: this.biasOutput,
        };
    }

    static deserialize(data) {
        const nn = new NeuralNetwork(data.inputNodes, data.hiddenNodes, data.outputNodes);
        nn.weightsInputHidden = data.weightsInputHidden;
        nn.weightsHiddenOutput = data.weightsHiddenOutput;
        nn.biasHidden = data.biasHidden;
        nn.biasOutput = data.biasOutput;
        return nn;
    }
}
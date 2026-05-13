export const saveBestBrain = (brain) => {
    localStorage.setItem("bestBrain", JSON.stringify(brain.serialize()));
};

export const loadBestBrain = () => {
    const data = localStorage.getItem("bestBrain");
    if (data) {
        return NeuralNetwork.deserialize(JSON.parse(data));
    }
    return null;
};
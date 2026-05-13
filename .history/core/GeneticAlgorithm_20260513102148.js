import { Car } from '../src/Car.js';
import { NeuralNetwork } from '../src/NeuralNetwork.js';
import { Config } from './Config.js';

export class GeneticAlgorithm {
    constructor(populationSize) {
        this.populationSize = populationSize;
        this.population = [];
    }

    initializePopulation(road) {
        this.population = [];
        for (let i = 0; i < this.populationSize; i++) {
            const car = new Car(road.getLaneCenter(1), 100, 30, 50, "AI");
            this.population.push(car);
        }
        return this.population;
    }

    nextGeneration(oldPopulation) {
        // Sort by fitness (lower Y is better)
        oldPopulation.sort((a, b) => a.y - b.y);

        // Select the best cars for reproduction
        const newPopulation = [];
        const eliteSize = Math.floor(this.populationSize * Config.ELITISM_RATE);

        // Carry over the best cars (elitism)
        for (let i = 0; i < eliteSize; i++) {
            newPopulation.push(oldPopulation[i]);
        }

        // Breed new cars
        for (let i = eliteSize; i < this.populationSize; i++) {
            const parent1 = this.selectParent(oldPopulation);
            const parent2 = this.selectParent(oldPopulation);
            const childBrain = NeuralNetwork.crossover(parent1.brain, parent2.brain);
            childBrain.mutate(Config.MUTATION_RATE);

            const child = new Car(
                oldPopulation[0].x,
                oldPopulation[0].y,
                30,
                50,
                "AI"
            );
            child.brain = childBrain;
            newPopulation.push(child);
        }

        this.population = newPopulation;
    }

    selectParent(population) {
        // Tournament selection
        const tournamentSize = 5;
        const tournament = [];
        for (let i = 0; i < tournamentSize; i++) {
            tournament.push(population[Math.floor(Math.random() * population.length)]);
        }
        tournament.sort((a, b) => a.y - b.y);
        return tournament[0];
    }
}
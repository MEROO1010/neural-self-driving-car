import { Car } from '../src/Car.js';
import { Road } from '../src/Road.js';
import { TrafficCar } from '../src/TrafficCar.js';
import { GeneticAlgorithm } from './GeneticAlgorithm.js'; // This is correct (same folder)
import { Config } from './Config.js'; // This is correct (same folder)
export class Simulation {
    constructor() {
        this.canvas = document.getElementById("simulationCanvas");
        this.ctx = this.canvas.getContext("2d");
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;

        this.road = new Road(this.canvas.width / 2, this.canvas.width * 0.9, 3);
        this.car = new Car(this.road.getLaneCenter(1), 100, 30, 50, "KEYS");
        this.traffic = [
            new TrafficCar(this.road, 0),
            new TrafficCar(this.road, 1),
            new TrafficCar(this.road, 2),
        ];

        this.geneticAlgorithm = new GeneticAlgorithm(Config.POPULATION_SIZE);
        this.cars = this.geneticAlgorithm.initializePopulation(this.road);
        this.bestCar = null;

        this.generation = 0;
        this.fps = 0;
        this.lastTime = 0;
        this.frameCount = 0;
        this.lastFpsUpdate = 0;

        this.animate();
        window.addEventListener("resize", () => this.resizeCanvas());
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    animate(time = 0) {
        const deltaTime = time - this.lastTime;
        this.lastTime = time;

        this.frameCount++;
        if (time - this.lastFpsUpdate >= 1000) {
            this.fps = this.frameCount;
            this.frameCount = 0;
            this.lastFpsUpdate = time;
        }

        this.update();
        this.draw();

        requestAnimationFrame((t) => this.animate(t));
    }

    update() {
        this.traffic.forEach((car) => car.update(this.road.borders, this.traffic));

        if (this.cars.length > 0) {
            this.cars.forEach((car) => car.update(this.road.borders, this.traffic));

            // Check if all cars are damaged
            const allDamaged = this.cars.every((car) => car.damaged);
            if (allDamaged) {
                this.nextGeneration();
            }

            // Find the best car
            this.bestCar = this.cars.reduce((best, car) =>
                car.y < best.y ? car : best
            , this.cars[0]);
        }

        this.car.update(this.road.borders, this.traffic);
    }

    nextGeneration() {
        this.geneticAlgorithm.nextGeneration(this.cars);
        this.cars = this.geneticAlgorithm.population;
        this.generation++;
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.save();
        this.ctx.translate(0, -this.bestCar?.y || 0);

        this.road.draw(this.ctx);

        this.traffic.forEach((car) => car.draw(this.ctx));

        if (this.cars.length > 0) {
            this.cars.forEach((car) => car.draw(this.ctx, "blue"));
        }

        this.car.draw(this.ctx, "yellow");

        this.ctx.restore();

        // Draw UI
        document.getElementById("info").textContent =
            `FPS: ${this.fps} | Generation: ${this.generation} | Best Fitness: ${this.bestCar ? -this.bestCar.y : 0}`;
    }
}

// Initialize simulation
new Simulation();
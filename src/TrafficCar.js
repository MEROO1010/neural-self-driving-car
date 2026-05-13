import { Car } from './Car.js';

export class TrafficCar extends Car {
    constructor(road, laneIndex = 0) {
        const x = road.getLaneCenter(laneIndex);
        const y = -100 - Math.random() * 100;
        super(x, y, 30, 50, "DUMMY", 2);
        this.road = road;
        this.laneIndex = laneIndex;
    }

    update(roadBorders, traffic) {
        if (this.y > 1000) {
            this.y = -100 - Math.random() * 100;
            this.laneIndex = Math.floor(Math.random() * this.road.laneCount);
            this.x = this.road.getLaneCenter(this.laneIndex);
        }
        super.update(roadBorders, traffic);
    }

    draw(ctx) {
        super.draw(ctx, "red");
    }
}
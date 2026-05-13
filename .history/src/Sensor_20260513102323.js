export class Sensor {
    constructor(car, rayCount = 5, rayLength = 150, raySpread = Math.PI / 2) {
        this.car = car;
        this.rayCount = rayCount;
        this.rayLength = rayLength;
        this.raySpread = raySpread;
        this.rays = [];
        this.readings = [];
    }

    update(roadBorders, traffic) {
        this.rays = [];
        this.readings = [];

        for (let i = 0; i < this.rayCount; i++) {
            const rayAngle = this.lerp(
                this.car.angle - this.raySpread / 2,
                this.car.angle + this.raySpread / 2,
                i / (this.rayCount - 1)
            );

            const start = { x: this.car.x, y: this.car.y };
            const end = {
                x: this.car.x - Math.sin(rayAngle) * this.rayLength,
                y: this.car.y - Math.cos(rayAngle) * this.rayLength,
            };

            this.rays.push([start, end]);

            const touches = this.getIntersections(
                [start, end],
                roadBorders,
                traffic
            );

            if (touches.length === 0) {
                this.readings.push(0);
            } else {
                const offsets = touches.map((e) => e.offset);
                const minOffset = Math.min(...offsets);
                this.readings.push(minOffset);
            }
        }
    }

    lerp(a, b, t) {
        return a + (b - a) * t;
    }

    getIntersections(ray, roadBorders, traffic) {
        let intersections = [];

        // Check intersections with road borders
        for (let i = 0; i < roadBorders.length; i++) {
            const touch = this.getIntersection(
                ray[0],
                ray[1],
                roadBorders[i][0],
                roadBorders[i][1]
            );
            if (touch) {
                intersections.push(touch);
            }
        }

        // Check intersections with traffic cars
        for (let i = 0; i < traffic.length; i++) {
            const poly = traffic[i].polygon;
            for (let j = 0; j < poly.length; j++) {
                const touch = this.getIntersection(
                    ray[0],
                    ray[1],
                    poly[j],
                    poly[(j + 1) % poly.length]
                );
                if (touch) {
                    intersections.push(touch);
                }
            }
        }

        return intersections;
    }

    getIntersection(A, B, C, D) {
        const a1 = B.y - A.y;
        const b1 = A.x - B.x;
        const c1 = a1 * A.x + b1 * A.y;

        const a2 = D.y - C.y;
        const b2 = C.x - D.x;
        const c2 = a2 * C.x + b2 * C.y;

        const determinant = a1 * b2 - a2 * b1;

        if (determinant === 0) {
            return null;
        }

        const x = (b2 * c1 - b1 * c2) / determinant;
        const y = (a1 * c2 - a2 * c1) / determinant;

        const isOnSegment1 = (x >= Math.min(A.x, B.x) && x <= Math.max(A.x, B.x)) &&
                            (y >= Math.min(A.y, B.y) && y <= Math.max(A.y, B.y));
        const isOnSegment2 = (x >= Math.min(C.x, D.x) && x <= Math.max(C.x, D.x)) &&
                            (y >= Math.min(C.y, D.y) && y <= Math.max(C.y, D.y));

        if (isOnSegment1 && isOnSegment2) {
            const offset = Math.sqrt((x - A.x) ** 2 + (y - A.y) ** 2);
            return { x, y, offset };
        }

        return null;
    }

    draw(ctx) {
        for (let i = 0; i < this.rayCount; i++) {
            let end = this.rays[i][1];
            if (this.readings[i]) {
                end = this.getEndPoint(this.rays[i][0], this.rays[i][1], this.readings[i]);
            }

            ctx.beginPath();
            ctx.lineWidth = 2;
            ctx.strokeStyle = "yellow";
            ctx.moveTo(this.rays[i][0].x, this.rays[i][0].y);
            ctx.lineTo(end.x, end.y);
            ctx.stroke();

            ctx.beginPath();
            ctx.lineWidth = 2;
            ctx.strokeStyle = "black";
            ctx.moveTo(this.rays[i][1].x, this.rays[i][1].y);
            ctx.lineTo(end.x, end.y);
            ctx.stroke();
        }
    }

    getEndPoint(start, end, offset) {
        const ratio = offset / this.rayLength;
        return {
            x: start.x + (end.x - start.x) * ratio,
            y: start.y + (end.y - start.y) * ratio,
        };
    }
}
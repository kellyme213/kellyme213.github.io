function day31(p) {
    
    var pixels = [];
    var sortedPixels = [];
    var mapping = {};
    
    function lerp(a, b, t) {
        return {
            x: a.x * t + (1.0 - t) * b.x,
            y: a.y * t + (1.0 - t) * b.y
        };
    }
    
    function sortFunction(s) {
        sortedPixels = pixels;
        
        if (s == 0) {
            sortedPixels.sort((a, b) => a.r - b.r);
        } else if (s == 1) {
            sortedPixels.sort((a, b) => a.g - b.g);
        } else {
            sortedPixels.sort((a, b) => a.b - b.b);
        }
        
        for (var n = 0; n < sortedPixels.length; n++) {
            var s = JSON.stringify(sortedPixels[n]);
            mapping[s] = {x: Math.floor(n / 10), y: n % 10};
        }

    }
    
    p.setup = function () {
        p.createCanvas(1000, 1000);
        
        for (var n = 0; n < 10; n++) {
            for (var m = 0; m < 10; m++) {
                pixels.push({x: n, y: m,
                    r: p.random(255),
                    g: p.random(255),
                    b: p.random(255)
                });
            }
        }
        
        sortFunction(s);
        
    }
    
    var t = 0.001;
    var d = 0.03;
    var t2 = 0;
    var s = 0;
    p.draw = function () {
        p.background(245, 245, 230);
        p.strokeWeight(1);
        for (var n = 0; n < pixels.length; n++) {
            p.fill(pixels[n].r, pixels[n].g, pixels[n].b);
            let m = mapping[JSON.stringify(pixels[n])];
            let l = lerp(m, {x: pixels[n].x, y: pixels[n].y}, t);
            //console.log(m);
            p.rect(25 + l.x * 95, 25 + l.y * 95, 95, 95, 20);
        }
        t += d;
        if (t >= 1.0) {
            d = 0;
            t = 1.001;
            t2 += 0.01;
        }
        if (t <= 0.0) {
            d = 0;
            t = -0.001;
            t2 += 0.01;
        }
        
        if (Math.abs(t2 - 0.5) < 0.001) {
            if (t < 0.5) {
                for (var n = 0; n < pixels.length; n++) {
                    if (s == 0) {
                        pixels[n].r = p.random(255);
                    } else if (s == 1) {
                        pixels[n].g = p.random(255);
                    } else {
                        pixels[n].b = p.random(255);
                    }
                }
                sortFunction(s);
            }
        }
        
        if (t2 > 1.0) {
            if (t > 0.5) {
                d = -0.03;
                t = 0.999;
            } else {
                d = 0.03;
                t = 0.001;
                
                s = (s + 1) % 3;
                
                
                sortFunction(s);
            }
            t2 = 0;
        }
    }
}

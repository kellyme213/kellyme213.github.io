function day1(p) {
    
    var yellow = {r: 240, g: 200, b: 50};
    var orange = {r: 255, g: 128, b: 0};
    var red =    {r: 220, g: 0, b: 0};
    var white =  {r: 240, g: 240, b: 240};

    
    
    var pixels = [red, red,
                  orange, orange,
                  yellow, yellow,
                  white];
    
    
    p.setup = function () {
        p.createCanvas(1000, 1000);
        p.frameRate(60);
    }
    p.draw = function () {
        p.background(100);
        p.strokeWeight(0);
        
        p.textAlign(p.CENTER, p.CENTER);
        
        
        for (var x = 0; x < 1000; x++) {
            var color = pixels[Math.floor(p.random(pixels.length))];
            p.fill(color.r, color.g, color.b);
            var r = p.random(10, 70);
            p.circle(p.random(1000), p.random(1000), r, r);
        }

        
        p.fill(0, 0, 0);
        p.textSize(180);
        p.text('NUCLEAR', 500, 300);
        

        p.fill(0, 0, 0);
        p.textSize(100);
        p.text('SIMULATORRRRR', 500, 700);
        
        
        
        
        

        
        p.textSize(180);
        p.fill(255, 0, 0);
        p.strokeWeight(10);
        if (p.frameCount % 6 < 3) {
            //p.strokeWeight(20);
        }
        p.stroke(255, 255, 255);
        p.text('EXPLOSION', 500, 500);
        p.strokeWeight(0);


    }
}

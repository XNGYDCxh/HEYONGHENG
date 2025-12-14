<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>简单下雪场景</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Arial', sans-serif;
            color: white;
            min-height: 100vh;
            overflow: hidden;
        }
        
        .info {
            position: absolute;
            top: 20px;
            left: 20px;
            z-index: 10;
            background-color: rgba(0, 0, 0, 0.3);
            padding: 15px;
            border-radius: 10px;
            max-width: 300px;
        }
        
        h1 {
            font-size: 24px;
            margin-bottom: 10px;
        }
        
        p {
            font-size: 14px;
            line-height: 1.5;
        }
        
        #snowCanvas {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 1;
        }
        
        .ground {
            position: absolute;
            bottom: 0;
            left: 0;
            width: 100%;
            height: 150px;
            background-color: rgba(255, 255, 255, 0.9);
            z-index: 2;
        }
        
        .moon {
            position: absolute;
            top: 80px;
            right: 100px;
            width: 80px;
            height: 80px;
            background-color: rgba(255, 255, 255, 0.9);
            border-radius: 50%;
            box-shadow: 0 0 50px rgba(255, 255, 255, 0.5);
            z-index: 0;
        }
        
        .tree {
            position: absolute;
            bottom: 150px;
            z-index: 3;
        }
        
        .tree1 {
            left: 15%;
            height: 200px;
        }
        
        .tree2 {
            right: 20%;
            height: 250px;
        }
    </style>
</head>
<body>
    <div class="info">
        <h1>下雪场景</h1>
        <p>这是一个简单的JavaScript下雪模拟效果。雪花会随机生成并自然飘落，堆积在地面上。</p>
    </div>
    
    <div class="moon"></div>
    
    <div class="tree tree1">
        <svg viewBox="0 0 100 200" width="100" height="200">
            <polygon points="50,0 70,50 90,80 80,100 95,130 70,150 75,180 50,200 25,180 30,150 5,130 20,100 10,80 30,50" fill="#2e7d32"/>
            <rect x="45" y="180" width="10" height="20" fill="#5d4037"/>
        </svg>
    </div>
    
    <div class="tree tree2">
        <svg viewBox="0 0 100 200" width="100" height="200">
            <polygon points="50,0 65,40 85,70 70,90 90,120 60,140 70,170 50,200 30,170 40,140 10,120 30,90 15,70 35,40" fill="#1b5e20"/>
            <rect x="45" y="180" width="10" height="20" fill="#5d4037"/>
        </svg>
    </div>
    
    <div class="ground"></div>
    
    <canvas id="snowCanvas"></canvas>

    <script>
        // 获取canvas元素和上下文
        const canvas = document.getElementById('snowCanvas');
        const ctx = canvas.getContext('2d');
        
        // 设置canvas尺寸为窗口大小
        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        
        // 初始化canvas尺寸
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        
        // 雪花数组
        let snowflakes = [];
        
        // 雪花类
        class Snowflake {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 4 + 2;
                this.speed = Math.random() * 2 + 1;
                this.wind = Math.random() * 1 - 0.5;
                this.opacity = Math.random() * 0.5 + 0.5;
                this.wobble = Math.random() * 0.5;
                this.wobbleSpeed = Math.random() * 0.05;
                this.wobblePos = 0;
            }
            
            update() {
                // 更新位置
                this.y += this.speed;
                this.x += this.wind + Math.sin(this.wobblePos) * this.wobble;
                this.wobblePos += this.wobbleSpeed;
                
                // 如果雪花落到地面，重置到顶部
                if (this.y > canvas.height - 150) {
                    this.reset();
                }
                
                // 如果雪花飘出左右边界，重置
                if (this.x > canvas.width || this.x < 0) {
                    this.reset();
                }
            }
            
            reset() {
                this.x = Math.random() * canvas.width;
                this.y = -10;
                this.size = Math.random() * 4 + 2;
                this.speed = Math.random() * 2 + 1;
                this.wind = Math.random() * 1 - 0.5;
            }
            
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
                ctx.fill();
                
                // 添加一些简单的雪花细节
                ctx.beginPath();
                ctx.arc(this.x - this.size/3, this.y, this.size/3, 0, Math.PI * 2);
                ctx.arc(this.x + this.size/3, this.y, this.size/3, 0, Math.PI * 2);
                ctx.arc(this.x, this.y - this.size/3, this.size/3, 0, Math.PI * 2);
                ctx.arc(this.x, this.y + this.size/3, this.size/3, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        
        // 初始化雪花
        function initSnowflakes(count) {
            snowflakes = [];
            for (let i = 0; i < count; i++) {
                snowflakes.push(new Snowflake());
            }
        }
        
        // 绘制地面上的雪堆
        function drawSnowPiles() {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
            ctx.fillRect(0, canvas.height - 150, canvas.width, 150);
            
            // 绘制不平整的雪堆顶部
            ctx.beginPath();
            ctx.moveTo(0, canvas.height - 150);
            
            for (let x = 0; x < canvas.width; x += 10) {
                let y = canvas.height - 150 + Math.sin(x * 0.01) * 15;
                ctx.lineTo(x, y);
            }
            
            ctx.lineTo(canvas.width, canvas.height - 150);
            ctx.closePath();
            ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
            ctx.fill();
        }
        
        // 动画循环
        function animate() {
            // 清除画布
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // 绘制夜空背景
            const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
            gradient.addColorStop(0, '#1a237e');
            gradient.addColorStop(1, '#0d47a1');
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            // 绘制月亮
            ctx.beginPath();
            ctx.arc(canvas.width - 100, 80, 40, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
            ctx.fill();
            
            // 绘制地面雪堆
            drawSnowPiles();
            
            // 更新和绘制所有雪花
            snowflakes.forEach(snowflake => {
                snowflake.update();
                snowflake.draw();
            });
            
            // 继续动画循环
            requestAnimationFrame(animate);
        }
        
        // 启动
        initSnowflakes(150); // 150个雪花
        animate();
        
        // 添加一些交互效果：点击增加雪花
        canvas.addEventListener('click', function(event) {
            for (let i = 0; i < 10; i++) {
                const snowflake = new Snowflake();
                snowflake.x = event.clientX;
                snowflake.y = event.clientY;
                snowflakes.push(snowflake);
            }
        });
    </script>
</body>
</html>
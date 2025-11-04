var score = 0

var gameState = "play"


function preload() {
    trexMoving = loadAnimation("trex1.png", "trex2.png", "trex3.png")
    groundMoving = loadImage("ground.png")
    cloudMoving = loadImage("cloud.png")
    obstacle1 = loadImage("obstacle1.png")
    obstacle2 = loadImage("obstacle2.png")
    obstacle3 = loadImage("obstacle3.png")
    obstacle4 = loadImage("obstacle4.png")
    obstacle5 = loadImage("obstacle5.png")
    obstacle6 = loadImage("obstacle6.png")
    gameOverImage = loadImage("GAME OVER.png")
    restartImage = loadImage("restart.png")
    trex_collided = loadAnimation("trex_collided.png")
}

function setup() {
    createCanvas(1000, 800)

    trex = createSprite(200, 600, 100, 50)
    trex.addAnimation("moving", trexMoving)
    trex.addAnimation("collided", trex_collided)
    trex.debug = false
    trex.setCollider("circle", 0, 0, 50)

    ground = createSprite(500, 600, 1000, 5)
    ground.addImage("moving", groundMoving)
    ground.velocityX = -5

    gameOver = createSprite(400, 400)
    gameOver.addImage("Image", gameOverImage)

    restart = createSprite(400, 450)
    restart.addImage("Image", restartImage)

    obstacleGroup = new Group()
    gameOver.visible = false
    restart.visible = false

    cloudGroup = new Group()
    gameOver.visible = false
    restart.visible = false
}

function draw() {
    background("cyan")

    if (gameState === "play") {
        if (keyDown("space") && trex.collide(ground)) {
            trex.velocityY = -15

        }

        trex.velocityY = trex.velocityY + 0.5//gravity



        if (ground.x < 0) {
            ground.x = width / 2

        }

        score = score + Math.round(getFrameRate() / 60)

        if (trex.isTouching(obstacleGroup)) {
            gameOver.visible = true
            restart.visible = true
            gameState = "end"
        }

        createClouds()

        createObstacle()


    }

    if (gameState === "end") {
        trex.velocityY = 0
        ground.velocityX = 0
        obstacleGroup.setVelocityXEach(0)
        obstacleGroup.setLifetimeEach(-1)
        cloudGroup.setVelocityXEach(0)
        cloudGroup.setLifetimeEach(-1)
        trex.changeAnimation("collided", trex_collided)

        if (mousePressedOver(restart) || keyDown("alt")) {
            reset()
        }

    }





    trex.collide(ground)



    textSize(100)

    text("Score: " + score, 200, 200)










    drawSprites()
}

function reset() {
    gameState = "play"
    score = 0
    obstacleGroup.destroyEach()
    cloudGroup.destroyEach()
    ground.velocityX = -5
    trex.changeAnimation("moving", trexMoving)
    gameOver.visible = false
    restart.visible = false



}

function createClouds() {
    if (frameCount % 60 === 0) {
        var cloud = createSprite(750, random(20, 570))
        cloud.velocityX = -5
        cloud.addImage(cloudMoving)
        trex.depth = cloud.depth + 1
        cloud.lifetime = 200
        cloudGroup.add(cloud)
    }
}

function createObstacle() {
    if (frameCount % 102 === 0) {
        var obstacle = createSprite(750, 560)
        obstacle.velocityX = -5
        obstacle.lifetime = 200
        obstacleGroup.add(obstacle)
        var num = Math.round(random(1, 6))
        switch (num) {

            case 1: obstacle.addImage(obstacle1)
                break;

            case 2: obstacle.addImage(obstacle2)
                break;

            case 3: obstacle.addImage(obstacle3)
                break;

            case 4: obstacle.addImage(obstacle4)
                break;

            case 5: obstacle.addImage(obstacle5)
                break;

            case 6: obstacle.addImage(obstacle6)
                break;


        }
    }


}
















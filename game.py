import pygame
import random

pygame.init()

WIDTH, HEIGHT = 600, 400
CELL = 20

screen = pygame.display.set_mode((WIDTH, HEIGHT))
pygame.display.set_caption("Snake")

clock = pygame.time.Clock()

snake = [(100, 100)]
dx, dy = CELL, 0


def spawn_food():
    while True:
        position = (
            random.randrange(0, WIDTH, CELL),
            random.randrange(0, HEIGHT, CELL)
        )
        if position not in snake:
            return position


food = spawn_food()

running = True

while running:

    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False

        if event.type == pygame.KEYDOWN:
            if event.key == pygame.K_UP:
                dx, dy = 0, -CELL
            elif event.key == pygame.K_DOWN:
                dx, dy = 0, CELL
            elif event.key == pygame.K_LEFT:
                dx, dy = -CELL, 0
            elif event.key == pygame.K_RIGHT:
                dx, dy = CELL, 0

    head = (snake[0][0] + dx, snake[0][1] + dy)
    snake.insert(0, head)

    if head == food:
        food = spawn_food()
    else:
        snake.pop()

    if (
        head[0] < 0 or head[0] >= WIDTH or
        head[1] < 0 or head[1] >= HEIGHT or
        head in snake[1:]
    ):
        running = False

    screen.fill((30, 30, 30))

    pygame.draw.rect(screen, (255, 0, 0), (*food, CELL, CELL))

    for block in snake:
        pygame.draw.rect(screen, (0, 255, 0), (*block, CELL, CELL))

    pygame.display.flip()
    clock.tick(10)

pygame.quit()
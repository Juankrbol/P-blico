## Juego de Piedra, papel o tijera.
## Elaborado por Juank

import random


def JuegoPPT():
    usuario = input("Vas a escoger una opoción así: 'PI' es Piedra; 'PA' es Papel y 'TI' será Tijera. \n").lower()
    compu = random.choice(['pi', 'pa', 'ti'])

    if usuario == compu:
        return 'Empate!'

    if el_gana(usuario, compu):
        return 'Ganaste!'

    return 'Yo gano!'


def el_gana(jugador, oponente):
    if ((jugador == 'pi' and oponente == 'ti') or (jugador == 'ti' and oponente =='pa') or (jugador == 'pa' and oponente == 'pi')): 
        return True
    else:
        return False

##    print ("yo ")
##    print (compu)


print(JuegoPPT())











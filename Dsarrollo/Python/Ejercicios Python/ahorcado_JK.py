## Juego del Ahorcado
## Hecho por Juank

import random
import string


from palabras import palabras
from ahorcado_diagramas import vidas_diccionario_visual 

def palabra_valida(palabras):
    palabra = random.choice(palabras)

    while '_' in palabra or ' ' in palabra:
            palabra = random.choice(palabras)

    return palabra.upper()
    


def ahorcado():

    print("**************************************")
    print("*       Bienvenido(a) al juego del ahorcado       *")
    print("**************************************")

    palabra = palabra_valida(palabras)

    letras_X_adivinar = set(palabra)
    letras_adivinadas = set()
    abcdario = set(string.ascii_uppercase)

    vidas = 7

    while len(letras_X_adivinar) > 0 and vidas > 0:
        print (f"Te quedan {vidas} vidas y has usado estas letras: {' '.join(letras_adivinadas)}")
        adivinar = [letra if letra in letras_adivinadas else '_' for letra in palabra]
        print(vidas_diccionario_visual[vidas])
        print(f"palabra: {' '.join(adivinar)}")

        letra_escogida = input("Por favor escoge y digita una letra:  ").upper()

        if letra_escogida in abcdario - letras_adivinadas:
            letras_adivinadas.add(letra_escogida)

            if letra_escogida in letras_X_adivinar:
                letras_X_adivinar.remove(letra_escogida)
                print(' ')
            else:
                vidas = vidas - 1
                print(f"\n  Tu letra {letra_escogida} no está en la palabra. ")
        elif letra_escogida in letras_adivinadas:
                print("\n Ya habías escogido esa letra. Por favor digita otra nueva ")
        else:
                print("\n Esta letra no es válida. ")

    if vidas == 0:
        print (vidas_diccionario_visual[vidas])
        print(f"Estás ahorcado!, perdiste!  ...cuanto lo lamento! La palabra era: {palabra}")

    else:
        print(f"Excelente!!  has adivinado la palabra  {palabra}! ")

ahorcado()



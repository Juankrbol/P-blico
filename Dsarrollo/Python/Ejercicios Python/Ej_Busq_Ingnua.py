# Haré una sección de búsqueda, sólo para la buesqueda sencilla
#Esta Búsqueda es la llamada Búsqueda ingenua
#En realidad es una búsqueda paso a paso, elemento X elemento
# Eso la hace muy lenta, para búsquedas grandes.
#Este repositorio lo hago para encontrar un fallo en mi otro programa de búsqueda Binaria.

import random
import time

def busq_ingnua(lista, objetivo):
     for i in range(len(lista)):
          if lista[i] == objetivo:
              return i
     return -1

tamaño = 500
conj_ini = set()

while len(conj_ini) < tamaño:
    conj_ini.add(random.randint(-3*tamaño, 3*tamaño))

    lista_ord = sorted(list(conj_ini))

    #    Medir Time Busq ingenua 
    ini_t = time.time()
    for objetivo in lista_ord:
        busq_ingnua(lista_ord, objetivo)
    fin_t = time.time()
print(f"Tiempo de Búsqueda Ingenua: {fin_t - ini_t} segundos ")


    
    

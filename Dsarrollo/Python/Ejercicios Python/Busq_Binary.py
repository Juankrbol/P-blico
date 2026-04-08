# Este programa es para conseguir un elemento específico dentro de una búsqueda
# Realizado por Juank

import random
import time

# def busq_ingnua(lista, objetivo):
#     for i in range(len(lista)):
#          if lista[i] == objetivo:
#              return i
#     return -1

# lista_jk = [1, 3, 5, 7, 9, 11, 13]
# print(busq_ingnua(lista_jk, 11))

# El problema de la Búsqueda Binaria, es que los elementos deben estar ordenados en forma ascendente.
# Veamos el desarrollo y pensamos cómo usarlo.

def Busq_Binary(lista, objetivo, lim_inf=None, lim_sup=None):
    if lim_inf is None:
        lim_inf = 0
    if lim_sup is None:
        lim_sup = len(lista)-1

    if lim_sup < lim_inf:
        return -1

    punto_med = (lim_inf + lim_sup) //2

    if lista[punto_med] == objetivo:
        return punto_med
    elif objetivo < lista[punto_med]:
        return Busq_Binary(lista, objetivo, lim_inf, punto_med-1)
    else:
        return Busq_Binary(lista, objetivo, punto_med+1, lim_sup)

# if '__name__'=='_main_':
#
#Ahora crearemos una lista con (miles) de números aleatorios.


    tamaño = 100
    conj_ini = set()

    while len(conj_ini) < tamaño:
        conj_ini.add(random.randint(-3*tamaño, 3*tamaño))

    lista_ord = sorted(list(conj_ini))

# Medir Time Busq ingenua 
#    ini_t = time.time()
#    for objetivo in lista_ord:
#        busq_ingnua(lista_ord, objetivo)
#    fin_t = time.time()
#    print(f"Tiempo de Búsqueda Ingenua: {fin_t - ini_t} segundos ")
#
# Medir time Búsqueda Ordenada 
    ini_t = time.time()
    for objetivo in lista_ord:
        Busq_Binary(lista_ord, objetivo)
    fin_t = time.time()
    
print(f"Tiempo de Búsqueda Binaria: {fin_t - ini_t} segundos ")

    
        
#    lista_jk = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19]
#    print(Busq_Binary(lista_jk, 7))

    


    

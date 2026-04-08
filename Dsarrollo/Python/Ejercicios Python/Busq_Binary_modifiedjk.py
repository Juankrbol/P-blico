# Este programa es para conseguir un elemento específico dentro de una búsqueda
# Realizado por Juank

import random
import time

print("Iniciando proceso...  ")

def busq_ingnua(lista, objetivo):
    for i in range(len(lista)):
        if lista[i] == objetivo:
            return i
    return -1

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

if __name__=='__main__':
    tamaño = 5000
    conj_ini = set()
    #Ahora crearemos una lista con (muchos) números aleatorios, para probar la búsqueda.
   
    while len(conj_ini) < tamaño:
        conj_ini.add(random.randint(-3*tamaño, 3*tamaño))

    lista_ord = sorted(list(conj_ini))

    # Medir el tiempo de búsqueda ingenua.
    t_ini = time.time()
    for objetivo in lista_ord:
        busq_ingnua(lista_ord, objetivo)
    t_fin = time.time()
    print(f"Tiempo de búsqueda ingenua: {t_fin - t_ini} segundos.")

    # Medir time de Búsqueda Ordenada o Binaria. 
    t_ini = time.time()
    for objetivo in lista_ord:
        Busq_Binary(lista_ord, objetivo)
    t_fin = time.time()
    
    print(f"Tiempo de Búsqueda Binaria: {t_fin - t_ini} segundos ")


# Busq_Binary()
print("Casi que no es capaz, no joda...")


# Creando mi propia versión del clásico  "bottles of beer on the wall"
"""
En mi propia versión, permitiré que el usuario escoja cuantas cervezas se quiere tomar
y además no las pondré en la pared, porque considero siempre deben estar sobre una mesa.


"""

import sys

n = int(input("Cuántas botellas de Cerveza te vas a tomar?  "))
if sys.argv[1:]:
    n = int(sys.argv[1])

def bottle(n):
    if n == 0: return "No hay más botellas de cerveza, sobre la mesa"
    if n == 1: return "Una botella de cerveza"
    return str(n) + " Botellas de cerveza "

def tomar(t):
    if t == ("N"): return "Excelente que no quieras tomar... adiós..."
    if t == ("S"): return "Ojalá sea la última de la ronda"
    return "Sólo entiendo un 'S' para sí o un 'N' para no   "



for i in range(n, 0, -1):
    print(bottle(i), "Sobre la mesa. ")
    print(bottle(i) + " ....")
    t = (input("Quieres tomar más? "))
    if t != tomar(t):
        print(tomar(t))
        break
    print("Toma una de la Ronda y pasa el resto... ")
    print(bottle(i-1), "En el estante,")
    

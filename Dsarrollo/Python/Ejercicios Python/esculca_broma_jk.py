# Programa de broma para incautos 1 de __
# Esto lo desarrolla Juank y lo comparte gratis.

import socket
import sys
hostname = socket.gethostname() 
ip = socket.gethostbyname(hostname)

objetivo = socket.gethostbyname(input("inserte la dirección IP:  "))

print("Escaneando objetivo...  " + objetivo)

print("El nombre de tu ordenador es: " + hostname)
print("Tu dirección IP es: "+ ip)

try:
    for port in range(1,150):
        s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        socket.setdefaulttimeout(1)
        resultado = s.connect_ex((objetivo, port))
        if resultado == 0:
            print("El puerto {} está abierto".format(port))
        s.close()

except:
    print("\n Proceso interrumpido o finalizado... ")
    print("\n Saliendo... ")
    sys.exit(0)
    

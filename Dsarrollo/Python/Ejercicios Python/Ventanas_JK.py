# Aprendiendo a desarrollar ventanas con TkInter
# Desarrollo del aprendiz JK


from tkinter import *

# Creamos la raiz o root de la App
# ventana = tkinter.Tk()
root = Tk()

#  Añadimos un título a la ventana
root.title("ARB. Sis. Pro. SAS. ")

# Añadir un icono (pero esto no funciona en MAC)
# Si el icono está en la misma carpeta, sólo se pone el nombre, de otra forma, hay que poner la ruta.
# root.iconbitmap [o el nombre que sea] igual con la ruta: ("iconos/nomb-icono.ico")
# root.title("nombreicono.ico")
root.iconbitmap("JK-Icono.ico")

#Poder redimencionar la ventana, sí o no se hace con 0 y 1 o con true or false
root.resizable(1, 1)  # o símplemente no escribo esta línea de código y la dejo por default movible
# lo anterior no funciona en MAC

# También podemos dimencionar la ventana en un tamaño específico con geometry:
# ventana.geometry("ancho"x"alto") todo entre comillas una sola vez
root.geometry("600x300") 
# etiq1 = tkinter.label(ventana, text = "Juego del Ahorcado")
# etiqueta.pack(side= tkinter.RIGHT)

# Primero decimos que proviene del frame
frame = Frame(root)
# Ahora empaquetamos el frame dentro de la raiz
frame.pack()
#ahora cambiamos el color del fondo
frame.config(bg="green")
#ahora le damos tamaño:
frame.config(width=400, height=200)


# Podríamos cambiar el formato del cursor, y muchas cosas más. 
# todo esto también se puede hacer para el root y en una sola instrucción, de la siguiente manera:
root.config(
    bg="blue",
    cursor="hand2",
    relief="sunken",
    bd=10
    )

# ventana.mainloop()

# Seguido es importante ejecutar un bucle infinito, para que mantenga actualizada la ventana

root.mainloop() # siempre va al final del programa
# Cambiando la extensión de la aplicación de .py a .pyw, sólo se abrirá la aplicación y no la consola.


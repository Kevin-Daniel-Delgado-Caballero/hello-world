/* Datos de la guía: cada lenguaje tiene su código y la explicación de cada línea. */
const LANGUAGES = [
  {
    id: "python",
    name: "Python",
    emoji: "🐍",
    color: "#4B8BBE",
    category: "Interpretado",
    difficulty: "Fácil",
    year: 1991,
    file: "hola.py",
    run: "python hola.py",
    desc: "Python es un lenguaje interpretado y muy legible. Se usa en ciencia de datos, automatización, inteligencia artificial y desarrollo web.",
    tip: "No hace falta compilar ni declarar tipos. Python lee el archivo de arriba a abajo y ejecuta cada instrucción.",
    lines: [
      { t: "# Nuestro primer programa en Python", c: true, n: "Empieza con #. Python ignora todo lo que va después de # en la misma línea. Sirve para dejar notas para las personas que lean el código." },
      { t: "mensaje = \"¡Hola, mundo!\"", n: "Crea una variable llamada mensaje. El signo = asigna el texto de la derecha a ese nombre. Las comillas dobles indican que \"¡Hola, mundo!\" es una cadena de texto (string)." },
      { t: "print(mensaje)", n: "Llama a print(), una función que ya viene incluida en Python. Muestra en la consola el contenido de la variable mensaje, es decir: ¡Hola, mundo!" }
    ]
  },
  {
    id: "javascript",
    name: "JavaScript (navegador)",
    emoji: "🌐",
    color: "#F7DF1E",
    category: "Web",
    difficulty: "Fácil",
    year: 1995,
    file: "hola.js",
    run: "Abre la consola del navegador (F12) y pega el código",
    desc: "JavaScript es el lenguaje que da vida a las páginas web. Los navegadores lo ejecutan directamente, sin instalar nada.",
    tip: "console.log() escribe en la consola de las herramientas de desarrollo del navegador, no en la página.",
    lines: [
      { t: "// Se ejecuta en la consola del navegador", c: true, n: "Las dos barras // inician un comentario. El navegador no ejecuta nada de esta línea." },
      { t: "const saludo = \"¡Hola, mundo!\";", n: "const crea una constante: una variable que no se puede reasignar después. Se le asigna la cadena de texto y el punto y coma cierra la instrucción." },
      { t: "console.log(saludo);", n: "console.log() escribe un valor en la consola. Recibe la variable saludo y muestra ¡Hola, mundo! en pantalla." }
    ]
  },
  {
    id: "nodejs",
    name: "Node.js",
    emoji: "🟢",
    color: "#68A063",
    category: "Web",
    difficulty: "Fácil",
    year: 2009,
    file: "hola.js",
    run: "node hola.js",
    desc: "Node.js permite ejecutar JavaScript fuera del navegador: en el servidor, en tu computadora o en la nube.",
    tip: "El mismo lenguaje que usa el navegador se ejecuta desde la terminal gracias al motor V8 de Node.js.",
    lines: [
      { t: "// Archivo: hola.js", c: true, n: "Un comentario con el nombre del archivo. Ayuda a saber cómo se llama y cómo ejecutarlo." },
      { t: "console.log(\"¡Hola, mundo!\");", n: "console.log() escribe el texto en la terminal y agrega un salto de línea al final. Recibe un literal de cadena encerrado entre comillas." }
    ]
  },
  {
    id: "typescript",
    name: "TypeScript",
    emoji: "🧩",
    color: "#3178C6",
    category: "Web",
    difficulty: "Media",
    year: 2012,
    file: "hola.ts",
    run: "tsc hola.ts && node hola.js",
    desc: "TypeScript es JavaScript con tipos. Detecta errores antes de ejecutar el programa y se compila a JavaScript normal.",
    tip: "El navegador y Node.js no entienden TypeScript directamente: primero se compila con tsc.",
    lines: [
      { t: "const saludo: string = \"¡Hola, mundo!\";", n: "Igual que en JavaScript, pero con : string. Esa anotación de tipo le dice a TypeScript que saludo solo puede contener texto." },
      { t: "console.log(saludo);", n: "Muestra el contenido de saludo en la consola. Al compilar, TypeScript quita los tipos y genera JavaScript equivalente." }
    ]
  },
  {
    id: "java",
    name: "Java",
    emoji: "☕",
    color: "#E76F00",
    category: "Compilado",
    difficulty: "Media",
    year: 1995,
    file: "HolaMundo.java",
    run: "javac HolaMundo.java && java HolaMundo",
    desc: "Java es un lenguaje compilado que se ejecuta en la máquina virtual de Java (JVM). Se usa en Android, servidores y sistemas empresariales.",
    tip: "Todo el código vive dentro de una clase y el programa arranca en el método main.",
    lines: [
      { t: "public class HolaMundo {", n: "Declara una clase llamada HolaMundo. public significa que cualquier parte del programa puede usarla. La llave { abre el bloque de la clase. El nombre del archivo debe ser igual al de la clase." },
      { t: "    public static void main(String[] args) {", n: "Es el punto de entrada: Java ejecuta primero este método. static permite llamarlo sin crear un objeto, void indica que no devuelve nada y String[] args recibe los argumentos de la terminal." },
      { t: "        System.out.println(\"¡Hola, mundo!\");", n: "System.out es la salida estándar. println() imprime el texto entre comillas y agrega un salto de línea al final." },
      { t: "    }", n: "Cierra el bloque del método main, que empezó en la segunda línea." },
      { t: "}", n: "Cierra el bloque de la clase HolaMundo. Sin esta llave el programa no compila." }
    ]
  },
  {
    id: "c",
    name: "C",
    emoji: "🔧",
    color: "#5C6BC0",
    category: "Compilado",
    difficulty: "Media",
    year: 1972,
    file: "hola.c",
    run: "gcc hola.c -o hola && ./hola",
    desc: "C es un lenguaje de bajo nivel y muy rápido. Es la base de sistemas operativos como Linux y de muchos otros lenguajes.",
    tip: "En C el texto no se imprime solo: le pides a la librería estándar que lo haga con printf().",
    lines: [
      { t: "#include <stdio.h>", c: true, n: "Incluye el archivo de cabecera stdio.h (STanDard Input/Output). Ahí se declara la función printf() que usaremos después." },
      { t: "", n: "Línea en blanco. Solo separa secciones para que el código sea más fácil de leer." },
      { t: "int main(void) {", n: "La función principal donde arranca todo programa en C. int dice que devuelve un número entero y void que no recibe parámetros. La llave { abre su bloque." },
      { t: "    printf(\"¡Hola, mundo!\\n\");", n: "printf() imprime el texto en la consola. El símbolo \\n dentro de las comillas es un salto de línea: mueve el cursor a la línea siguiente." },
      { t: "    return 0;", n: "Devuelve 0 al sistema operativo para indicar que el programa terminó sin errores. Un valor distinto de cero significa que algo falló." },
      { t: "}", n: "Cierra el bloque de la función main." }
    ]
  },
  {
    id: "cpp",
    name: "C++",
    emoji: "⚡",
    color: "#00599C",
    category: "Compilado",
    difficulty: "Media",
    year: 1985,
    file: "hola.cpp",
    run: "g++ hola.cpp -o hola && ./hola",
    desc: "C++ amplía C con objetos, plantillas y muchas herramientas. Se usa en videojuegos, motores gráficos y software de alto rendimiento.",
    tip: "std::cout es un flujo de salida: envías datos con el operador <<, que apunta hacia donde va el texto.",
    lines: [
      { t: "#include <iostream>", c: true, n: "Incluye la librería iostream (input/output stream), que contiene std::cout y std::endl." },
      { t: "", n: "Línea en blanco para separar la inclusión de la función principal." },
      { t: "int main() {", n: "La función principal del programa. Devuelve un entero (int) al sistema operativo y abre su bloque con {." },
      { t: "    std::cout << \"¡Hola, mundo!\" << std::endl;", n: "std::cout es la salida estándar. El operador << envía el texto hacia ella. std::endl agrega un salto de línea y vacía el búfer de salida." },
      { t: "    return 0;", n: "Indica que el programa terminó correctamente." },
      { t: "}", n: "Cierra el bloque de la función main." }
    ]
  },
  {
    id: "csharp",
    name: "C#",
    emoji: "🎮",
    color: "#9B4F96",
    category: "Compilado",
    difficulty: "Media",
    year: 2000,
    file: "Program.cs",
    run: "dotnet run",
    desc: "C# es el lenguaje de Microsoft para .NET. Se usa en aplicaciones de escritorio, servicios web y videojuegos con Unity.",
    tip: "El método Main es el punto de entrada. Console.WriteLine() escribe una línea en la consola.",
    lines: [
      { t: "using System;", n: "Importa el espacio de nombres System, que contiene la clase Console. Gracias a esto podemos escribir Console sin el prefijo System." },
      { t: "", n: "Línea en blanco que separa la importación de la clase." },
      { t: "class Program {", n: "Declara una clase llamada Program. En C# todo el código vive dentro de clases u otros tipos." },
      { t: "    static void Main() {", n: "Es el método que se ejecuta al iniciar el programa. static permite llamarlo sin crear un objeto y void indica que no devuelve un valor." },
      { t: "        Console.WriteLine(\"¡Hola, mundo!\");", n: "Console.WriteLine() imprime el texto en la consola y agrega un salto de línea." },
      { t: "    }", n: "Cierra el método Main." },
      { t: "}", n: "Cierra la clase Program." }
    ]
  },
  {
    id: "go",
    name: "Go",
    emoji: "🐹",
    color: "#00ADD8",
    category: "Compilado",
    difficulty: "Fácil",
    year: 2009,
    file: "hola.go",
    run: "go run hola.go",
    desc: "Go fue creado por Google. Es simple, rápido y compila a un único ejecutable. Se usa en servidores, herramientas de línea de comandos y sistemas distribuidos.",
    tip: "Cada archivo Go pertenece a un paquete. El paquete main es el que produce un programa ejecutable.",
    lines: [
      { t: "package main", n: "Declara que este archivo pertenece al paquete main. Go necesita que todo archivo empiece con su declaración de paquete." },
      { t: "", n: "Línea en blanco para separar las declaraciones." },
      { t: "import \"fmt\"", n: "Importa el paquete fmt (de formato), que incluye funciones para mostrar texto por pantalla." },
      { t: "", n: "Otra línea en blanco de separación." },
      { t: "func main() {", n: "Define la función main, el punto de entrada del programa ejecutable. Se abre su bloque con {." },
      { t: "    fmt.Println(\"¡Hola, mundo!\")", n: "Llama a la función Println del paquete fmt. Imprime el texto y añade un salto de línea automáticamente." },
      { t: "}", n: "Cierra la función main." }
    ]
  },
  {
    id: "rust",
    name: "Rust",
    emoji: "🦀",
    color: "#DEA584",
    category: "Compilado",
    difficulty: "Media",
    year: 2010,
    file: "hola.rs",
    run: "rustc hola.rs && ./hola",
    desc: "Rust es un lenguaje compilado que cuida la memoria sin recolector de basura. Es muy usado en sistemas, criptografía y herramientas de alto rendimiento.",
    tip: "println! no es una función normal: es una macro, por eso lleva el signo ! al final.",
    lines: [
      { t: "fn main() {", n: "Define con fn la función main, el punto de entrada de todo programa Rust. La llave { abre su bloque." },
      { t: "    println!(\"¡Hola, mundo!\");", n: "Invoca la macro println!, que escribe el texto en la consola con un salto de línea. El ; al final es obligatorio en las instrucciones." },
      { t: "}", n: "Cierra el bloque de la función main." }
    ]
  },
  {
    id: "ruby",
    name: "Ruby",
    emoji: "💎",
    color: "#CC342D",
    category: "Interpretado",
    difficulty: "Fácil",
    year: 1995,
    file: "hola.rb",
    run: "ruby hola.rb",
    desc: "Ruby es un lenguaje interpretado famoso por ser muy legible y por el framework Ruby on Rails. Está diseñado para que programar sea agradable.",
    tip: "En Ruby no necesitas paréntesis para llamar a un método si le pasas un texto.",
    lines: [
      { t: "# hola.rb", c: true, n: "Comentario con el nombre del archivo. Todo lo que sigue a # en la línea es ignorado por Ruby." },
      { t: "puts \"¡Hola, mundo!\"", n: "puts (put string) es un método que muestra el texto en la consola y agrega un salto de línea al final. Puedes ordenarlo como puts \"texto\" o puts(\"texto\")." }
    ]
  },
  {
    id: "php",
    name: "PHP",
    emoji: "🐘",
    color: "#777BB4",
    category: "Web",
    difficulty: "Fácil",
    year: 1995,
    file: "hola.php",
    run: "php hola.php",
    desc: "PHP es un lenguaje del lado del servidor. Genera páginas web dinámicas y está detrás de gran parte de WordPress y de la web moderna.",
    tip: "El código PHP se escribe entre las etiquetas <?php y ?>. Lo que está fuera se envía tal cual al navegador.",
    lines: [
      { t: "<?php", n: "Abre la etiqueta de PHP. A partir de aquí el servidor interpreta el texto como código PHP en lugar de enviarlo tal cual." },
      { t: "echo \"¡Hola, mundo!\\n\";", n: "echo es una construcción del lenguaje que imprime texto. El \\n dentro de las comillas es un salto de línea y el ; termina la instrucción." },
      { t: "?>", n: "Cierra la etiqueta de PHP. Todo lo que se escriba después se envía directamente al navegador. En archivos solo de PHP se puede omitir." }
    ]
  },
  {
    id: "swift",
    name: "Swift",
    emoji: "🦅",
    color: "#F05138",
    category: "Móvil",
    difficulty: "Fácil",
    year: 2014,
    file: "hola.swift",
    run: "swift hola.swift",
    desc: "Swift es el lenguaje de Apple para iOS, macOS, watchOS y tvOS. Es rápido, seguro y muy expresivo.",
    tip: "print() lee un valor de cualquier tipo y lo muestra como texto legible.",
    lines: [
      { t: "// hola.swift", c: true, n: "Comentario de una línea. Swift ignora el texto que sigue a //." },
      { t: "let saludo = \"¡Hola, mundo!\"", n: "let crea una constante. El tipo se deduce automáticamente: como le asignas texto entre comillas, saludo es de tipo String." },
      { t: "print(saludo)", n: "print() muestra el valor de saludo en la consola y agrega un salto de línea." }
    ]
  },
  {
    id: "kotlin",
    name: "Kotlin",
    emoji: "🟣",
    color: "#A97BFF",
    category: "Móvil",
    difficulty: "Fácil",
    year: 2011,
    file: "hola.kt",
    run: "kotlinc hola.kt -include-runtime -d hola.jar && java -jar hola.jar",
    desc: "Kotlin es un lenguaje moderno de JetBrains. Es el lenguaje recomendado para Android y también se usa en servidores y multiplataforma.",
    tip: "fun declara una función. La función main es el punto de entrada del programa.",
    lines: [
      { t: "fun main() {", n: "Declara con fun la función main, que se ejecuta al iniciar el programa. Los paréntesis están vacíos porque no recibe datos." },
      { t: "    println(\"¡Hola, mundo!\")", n: "println() imprime el texto en la consola y agrega un salto de línea. Recibe directamente la cadena entre comillas." },
      { t: "}", n: "Cierra el bloque de la función main." }
    ]
  },
  {
    id: "dart",
    name: "Dart",
    emoji: "🎯",
    color: "#0175C2",
    category: "Móvil",
    difficulty: "Fácil",
    year: 2011,
    file: "hola.dart",
    run: "dart run hola.dart",
    desc: "Dart es el lenguaje de Flutter, el framework de Google para crear aplicaciones móviles, web y de escritorio con un solo código.",
    tip: "void main() indica que la función principal no devuelve ningún valor.",
    lines: [
      { t: "void main() {", n: "Define la función main, punto de entrada del programa. void significa que no devuelve ningún valor." },
      { t: "  print('¡Hola, mundo!');", n: "print() muestra el texto en la consola. En Dart puedes usar comillas simples igual que comillas dobles para las cadenas." },
      { t: "}", n: "Cierra el bloque de la función main." }
    ]
  },
  {
    id: "lua",
    name: "Lua",
    emoji: "🌙",
    color: "#2C2D72",
    category: "Interpretado",
    difficulty: "Fácil",
    year: 1993,
    file: "hola.lua",
    run: "lua hola.lua",
    desc: "Lua es un lenguaje ligero y rápido que se incrusta en otros programas. Se usa mucho en videojuegos como Roblox y World of Warcraft, y en motores como LÖVE.",
    tip: "local limita la variable al archivo o bloque actual, una buena práctica para no ensuciar el entorno global.",
    lines: [
      { t: "-- hola.lua", c: true, n: "Comentario de una línea. En Lua empieza con dos guiones (--)." },
      { t: "local saludo = \"¡Hola, mundo!\"", n: "local crea una variable limitada al archivo actual. Se le asigna el texto entre comillas dobles." },
      { t: "print(saludo)", n: "print() es una función integrada que escribe sus argumentos en la consola. Aquí muestra el valor de saludo." }
    ]
  },
  {
    id: "perl",
    name: "Perl",
    emoji: "🐪",
    color: "#39457E",
    category: "Interpretado",
    difficulty: "Media",
    year: 1987,
    file: "hola.pl",
    run: "perl hola.pl",
    desc: "Perl es un lenguaje muy potente para procesar texto y tareas de administración de sistemas. Fue clave en los primeros años de la web.",
    tip: "use strict y use warnings activan controles que te avisan de errores comunes.",
    lines: [
      { t: "#!/usr/bin/perl", c: true, n: "Es el shebang. Indica al sistema operativo qué intérprete debe usar si ejecutas el archivo directamente como programa." },
      { t: "use strict;", n: "Activa las comprobaciones estrictas: obliga, por ejemplo, a declarar las variables antes de usarlas. Evita muchos errores." },
      { t: "use warnings;", n: "Activa los avisos de Perl ante situaciones sospechosas, como usar una variable sin valor." },
      { t: "print \"¡Hola, mundo!\\n\";", n: "print muestra el texto en la consola. Con \\n se añade el salto de línea. El ; cierra la instrucción." }
    ]
  },
  {
    id: "r",
    name: "R",
    emoji: "📊",
    color: "#276DC3",
    category: "Científico",
    difficulty: "Media",
    year: 1993,
    file: "hola.R",
    run: "Rscript hola.R",
    desc: "R está hecho para estadística, análisis de datos y gráficos. Es muy usado por científicos y analistas de datos.",
    tip: "<- es el operador clásico de asignación en R. También acepta =, pero <- es la convención.",
    lines: [
      { t: "# hola.R", c: true, n: "Comentario. En R todo lo que sigue a # se ignora hasta el final de la línea." },
      { t: "mensaje <- \"¡Hola, mundo!\"", n: "El operador <- asigna la cadena de texto a la variable llamada mensaje. Se lee como: mensaje recibe ¡Hola, mundo!" },
      { t: "cat(mensaje, \"\\n\")", n: "cat() concatena y muestra sus argumentos sin comillas. Muestra mensaje y luego un salto de línea (\\n)." }
    ]
  },
  {
    id: "matlab",
    name: "MATLAB",
    emoji: "📈",
    color: "#E16737",
    category: "Científico",
    difficulty: "Media",
    year: 1984,
    file: "hola.m",
    run: "Ejecuta hola en el intérprete de MATLAB u Octave",
    desc: "MATLAB es un entorno de cálculo numérico y visual. Se usa en ingeniería, física, procesamiento de señales y machine learning.",
    tip: "El punto y coma al final de una instrucción evita que MATLAB muestre el resultado automáticamente.",
    lines: [
      { t: "% hola.m", c: true, n: "Comentario. En MATLAB empieza con el símbolo %." },
      { t: "saludo = '¡Hola, mundo!';" , n: "Asigna el texto a la variable saludo. Las comillas simples crean una cadena de caracteres. El ; final oculta la salida automática." },
      { t: "disp(saludo);", n: "disp() muestra el valor de la variable en la ventana de comandos, sin mostrar el nombre de la variable." }
    ]
  },
  {
    id: "haskell",
    name: "Haskell",
    emoji: "🧠",
    color: "#5D4F85",
    category: "Funcional",
    difficulty: "Alta",
    year: 1990,
    file: "hola.hs",
    run: "runghc hola.hs",
    desc: "Haskell es un lenguaje puramente funcional. Los programas se construyen componiendo funciones en lugar de cambiar variables.",
    tip: "main es una acción de entrada/salida: el programa completo es esa acción.",
    lines: [
      { t: "main :: IO ()", n: "Es la firma de tipo. Declara que main es una acción de entrada/salida (IO) que no devuelve nada útil (()). Los :: separan el nombre de su tipo." },
      { t: "main = putStrLn \"¡Hola, mundo!\"", n: "Define main como la llamada a putStrLn con el texto. putStrLn imprime la cadena y añade un salto de línea. No hay paréntesis porque la llamada a función es solo yuxtaposición." }
    ]
  },
  {
    id: "elixir",
    name: "Elixir",
    emoji: "💧",
    color: "#6E4A7E",
    category: "Funcional",
    difficulty: "Media",
    year: 2011,
    file: "hola.exs",
    run: "elixir hola.exs",
    desc: "Elixir corre sobre la máquina virtual de Erlang (BEAM). Destaca en sistemas concurrentes, tolerantes a fallos y en tiempo real.",
    tip: "Los módulos agrupan funciones. Para llamar a una función de un módulo se usa Modulo.funcion().",
    lines: [
      { t: "# hola.exs", c: true, n: "Comentario de una línea. En Elixir empieza con #." },
      { t: "defmodule Hola do", n: "Define un módulo llamado Hola. La palabra clave do abre su bloque, que termina más abajo con end." },
      { t: "  def mundo do", n: "Define dentro del módulo una función pública llamada mundo. No recibe argumentos y su bloque también termina con end." },
      { t: "    IO.puts(\"¡Hola, mundo!\")", n: "IO.puts() imprime el texto en la consola y agrega un salto de línea. IO es el módulo de entrada/salida." },
      { t: "  end", n: "Cierra la función mundo." },
      { t: "end", n: "Cierra el módulo Hola." },
      { t: "", n: "Línea en blanco para separar la definición de su uso." },
      { t: "Hola.mundo()", n: "Llama a la función mundo del módulo Hola. Al ejecutar el archivo se imprime ¡Hola, mundo!" }
    ]
  },
  {
    id: "scala",
    name: "Scala",
    emoji: "🔺",
    color: "#DC322F",
    category: "Compilado",
    difficulty: "Alta",
    year: 2004,
    file: "HolaMundo.scala",
    run: "scala HolaMundo.scala",
    desc: "Scala combina programación orientada a objetos y funcional. Corre en la JVM y se usa en big data, por ejemplo con Apache Spark.",
    tip: "extends App convierte al objeto en un programa ejecutable: el código dentro de object se ejecuta al iniciar.",
    lines: [
      { t: "object HolaMundo extends App {", n: "Declara un objeto (una única instancia) llamado HolaMundo. extends App hereda del rasgo App, que permite ejecutar el cuerpo como programa principal. La llave abre su bloque." },
      { t: "  println(\"¡Hola, mundo!\")", n: "println() imprime el texto en la consola y agrega un salto de línea. Se usa sin prefijo porque Scala lo importa por defecto." },
      { t: "}", n: "Cierra el bloque del objeto HolaMundo." }
    ]
  },
  {
    id: "bash",
    name: "Bash",
    emoji: "🖥️",
    color: "#4EAA25",
    category: "Shell",
    difficulty: "Fácil",
    year: 1989,
    file: "hola.sh",
    run: "bash hola.sh",
    desc: "Bash es el intérprete de órdenes de Linux y macOS. Sirve para automatizar tareas escribiendo comandos en un archivo.",
    tip: "echo toma todo lo que le sigues y lo imprime. Los argumentos se separan con espacios.",
    lines: [
      { t: "#!/usr/bin/env bash", c: true, n: "Shebang. Indica al sistema que ejecute el archivo con el programa bash que encuentre en el PATH." },
      { t: "echo \"¡Hola, mundo!\"", n: "echo es una orden que imprime sus argumentos en la salida estándar y añade un salto de línea. Las comillas dobles protegen el texto del brillo de comodines." }
    ]
  },
  {
    id: "powershell",
    name: "PowerShell",
    emoji: "⚙️",
    color: "#5391FE",
    category: "Shell",
    difficulty: "Fácil",
    year: 2006,
    file: "hola.ps1",
    run: "pwsh hola.ps1",
    desc: "PowerShell es el shell y lenguaje de automatización de Microsoft. Se usa para administrar Windows, Azure y Microsoft 365.",
    tip: "Write-Host escribe directamente en la consola, pensado para mostrar mensajes a la persona que usa el script.",
    lines: [
      { t: "# hola.ps1", c: true, n: "Comentario de una línea. PowerShell ignora todo lo que va después de #." },
      { t: "Write-Host \"¡Hola, mundo!\"", n: "Write-Host escribe el texto en la consola. Recibe la cadena entre comillas dobles y la muestra tal cual." }
    ]
  },
  {
    id: "sql",
    name: "SQL",
    emoji: "🗄️",
    color: "#FF6B35",
    category: "Consultas",
    difficulty: "Fácil",
    year: 1974,
    file: "hola.sql",
    run: "Abre tu gestor de base de datos y pega la consulta",
    desc: "SQL es el lenguaje para crear, consultar y modificar bases de datos relacionales como MySQL, PostgreSQL y SQLite.",
    tip: "No necesitas tablas para hacer un Hola Mundo: puedes pedirle al motor que devuelva un texto literal.",
    lines: [
      { t: "-- Muestra una columna llamada saludo", c: true, n: "Comentario en SQL estándar. Empieza con dos guiones (--)." },
      { t: "SELECT '¡Hola, mundo!' AS saludo;", n: "SELECT pide devolver un valor. Aquí es la cadena literal entre comillas simples. AS saludo le pone nombre a la columna resultante y el ; cierra la consulta." }
    ]
  },
  {
    id: "assembly",
    name: "Ensamblador x86-64",
    emoji: "🧱",
    color: "#FBBF24",
    category: "Bajo nivel",
    difficulty: "Alta",
    year: 1978,
    file: "hola.asm",
    run: "nasm -f elf64 hola.asm && ld hola.o -o hola && ./hola",
    desc: "El ensamblador es la representación legible del código máquina. Este ejemplo usa el conjunto de instrucciones x86-64 en Linux con NASM.",
    tip: "Todo el diálogo con el sistema operativo se hace con llamadas al sistema: se pone el número en rax y los argumentos en los registros que corresponden.",
    lines: [
      { t: "section .data", c: true, n: "Abre la sección de datos: aquí se guardan los valores constantes que el programa usará." },
      { t: "    msg db \"Hello, world!\", 10", c: true, n: "Define la etiqueta msg. db reserva bytes con el texto y el valor 10, que es el código ASCII del salto de línea. Se usan caracteres ASCII simples para contar los bytes con facilidad." },
      { t: "section .text", c: true, n: "Abre la sección de código, donde van las instrucciones que se ejecutan." },
      { t: "    global _start", c: true, n: "Exporta la etiqueta _start para que el enlazador la conozca como punto de entrada del programa." },
      { t: "_start:", c: true, n: "Etiqueta que marca dónde empieza la ejecución del programa." },
      { t: "    mov rax, 1", c: true, n: "Carga en rax el número 1: es el identificador de la llamada al sistema write (escribir)." },
      { t: "    mov rdi, 1", c: true, n: "Carga en rdi el valor 1: el descriptor de archivo 1 es la salida estándar (la terminal)." },
      { t: "    mov rsi, msg", c: true, n: "Carga en rsi la dirección de memoria donde empieza el texto msg. Es la fuente de los datos que se escribirán." },
      { t: "    mov rdx, 14", c: true, n: "Carga en rdx la cantidad de bytes a escribir: 13 caracteres de Hello, world! más 1 byte del salto de línea." },
      { t: "    syscall", c: true, n: "Ejecuta la llamada al sistema configurada: escribe el mensaje en la terminal." },
      { t: "    mov rax, 60", c: true, n: "Carga en rax el número 60: es el identificador de la llamada al sistema exit (terminar el programa)." },
      { t: "    xor rdi, rdi", c: true, n: "Pone rdi en cero usando xor del registro consigo mismo. Es el código de salida 0 (sin errores)." },
      { t: "    syscall", c: true, n: "Ejecuta la llamada exit y devuelve el control al sistema operativo." }
    ]
  },
  {
    id: "html",
    name: "HTML",
    emoji: "🧱",
    color: "#E34F26",
    category: "Web",
    difficulty: "Fácil",
    year: 1993,
    file: "hola.html",
    run: "Abre el archivo con cualquier navegador",
    desc: "HTML no es exactamente un lenguaje de programación, sino de marcado: describe la estructura de una página web con etiquetas.",
    tip: "Las etiquetas suelen abrirse y cerrarse: <h1> y </h1>. El navegador interpreta esas etiquetas y dibuja el resultado.",
    lines: [
      { t: "<!DOCTYPE html>", c: true, n: "Declara que el documento es HTML5. Va siempre en la primera línea para que el navegador use el modo estándar." },
      { t: "<html lang=\"es\">", c: true, n: "El elemento raíz que envuelve toda la página. lang=\"es\" indica que el idioma del contenido es español, útil para lectores de pantalla y buscadores." },
      { t: "<head>", c: true, n: "Abre la cabecera: contiene información sobre la página que no se ve directamente." },
      { t: "  <meta charset=\"UTF-8\">", c: true, n: "Indica que el texto usa codificación UTF-8, así los acentos y los signos como ¡ se muestran correctamente." },
      { t: "  <title>Hola Mundo</title>", c: true, n: "Define el título que aparece en la pestaña del navegador. Se abre con <title> y se cierra con </title>." },
      { t: "</head>", c: true, n: "Cierra la cabecera." },
      { t: "<body>", c: true, n: "Abre el cuerpo: todo lo que se escribe aquí se muestra en la página." },
      { t: "  <h1>¡Hola, mundo!</h1>", c: true, n: "h1 es un encabezado de nivel 1, el título más importante. El navegador muestra el texto en grande y en negrita." },
      { t: "</body>", c: true, n: "Cierra el cuerpo de la página." },
      { t: "</html>", c: true, n: "Cierra el elemento raíz. Con esto termina el documento." }
    ]
  }
];

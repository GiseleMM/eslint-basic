
## 🧠 ¿Qué es ESLint?

**ESLint** es una herramienta que **analiza tu código JavaScript o TypeScript** para detectar **errores, malas prácticas o estilos inconsistentes**.

Por ejemplo:

* Te avisa si usas una variable que no declaraste.
* Te muestra advertencias si tienes código que nunca se ejecuta.
* Te ayuda a mantener un estilo de código consistente (espacios, comillas, punto y coma, etc.).

Es como un “**corrector ortográfico**” para tu código. 🧩

---

## ⚙️ Cómo instalar ESLint

1. Abre tu proyecto en la terminal.

2. Asegúrate de tener **Node.js** instalado (puedes verificar con `node -v`).

3. Instala ESLint con:

   ```bash
   npm install eslint --save-dev
   ```

4. Luego inicializa ESLint en tu proyecto con:

   ```bash
   npx eslint --init
   ```

   Este comando te hará una serie de preguntas, como:

   * ¿Qué tipo de módulos usas (ESM, CommonJS)?
   * ¿Usas TypeScript?
   * ¿Usas React, Vue o Node.js?
   * ¿Qué estilo de código quieres seguir? (por ejemplo, Airbnb, Standard, etc.)

   Al final te generará un archivo llamado `.eslintrc.json` (o `.js`, `.yaml`) con la configuración.

---

## 🧩 Cómo usarlo

Una vez configurado, puedes analizar tu código así:

```bash
npx eslint nombre-del-archivo.js
```

O para revisar **todo el proyecto**:

```bash
npx eslint .
```

Si quieres que ESLint **corrija automáticamente** algunos errores (como espacios o comillas), usa:

```bash
npx eslint . --fix
```

---

## 💡 Integración con tu editor

Si usas **VS Code**, instala la extensión **ESLint** desde el Marketplace.
Así verás los errores y advertencias directamente mientras escribes, sin tener que ejecutar comandos.

---

## 🎨 Ejemplo rápido

Supón que tienes este código:

```js
let x = 5
console.log("Hola Mundo")
```

ESLint podría avisarte:

* Que falta un punto y coma.
* Que estás usando comillas dobles en lugar de simples (según tu configuración).

Después de ejecutar `npx eslint . --fix`, puede quedar así:

```js
let x = 5;
console.log('Hola Mundo');
```



## 🧩 1️⃣ ESLint para un proyecto Node.js (JavaScript)

### 🚀 Instalación

Abre la terminal en tu proyecto y ejecuta:

```bash
npm init -y
npm install eslint --save-dev
npx eslint --init
```

Cuando el asistente te pregunte, elige más o menos esto:

```
✔ How would you like to use ESLint? · To check syntax and find problems
✔ What type of modules does your project use? · CommonJS
✔ Which framework does your project use? · None of these
✔ Does your project use TypeScript? · No
✔ Where does your code run? · Node
✔ What format do you want your config file to be in? · JSON
```

Esto generará un archivo `.eslintrc.json` con una configuración básica.

---

### 💡 Configuración recomendada (puedes editar `.eslintrc.json`)

```json
{
  "env": {
    "node": true,
    "es2021": true
  },
  "extends": ["eslint:recommended"],
  "parserOptions": {
    "ecmaVersion": 12
  },
  "rules": {
    "semi": ["error", "always"],
    "quotes": ["error", "single"],
    "no-unused-vars": "warn",
    "no-console": "off"
  }
}
```

### ✅ Uso

Analizar tu código:

```bash
npx eslint .
```

Corregir automáticamente:

```bash
npx eslint . --fix
```

---

## 🧩 2️⃣ ESLint para un proyecto Node.js con TypeScript

### 🚀 Instalación

Ejecuta:

```bash
npm init -y
npm install eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin typescript --save-dev
npx tsc --init
```

Y luego:

```bash
npx eslint --init
```

Cuando te pregunte:

```
✔ How would you like to use ESLint? · To check syntax, find problems, and enforce code style
✔ What type of modules does your project use? · CommonJS
✔ Which framework does your project use? · None of these
✔ Does your project use TypeScript? · Yes
✔ Where does your code run? · Node
✔ What format do you want your config file to be in? · JSON
```

---

### 💡 Configuración recomendada (`.eslintrc.json`)

```json
{
  "env": {
    "node": true,
    "es2021": true
  },
  "parser": "@typescript-eslint/parser",
  "parserOptions": {
    "ecmaVersion": "latest",
    "sourceType": "module"
  },
  "plugins": ["@typescript-eslint"],
  "extends": [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended"
  ],
  "rules": {
    "semi": ["error", "always"],
    "quotes": ["error", "single"],
    "@typescript-eslint/no-unused-vars": ["warn"],
    "no-console": "off"
  }
}
```

---

### ✅ Uso

Analizar todo el proyecto:

```bash
npx eslint .
```

Corregir automáticamente:

```bash
npx eslint . --fix
```

---

## 🧠 Extra: integrar con VS Code

1. Instala la extensión **ESLint** de Microsoft en VS Code.
2. Asegúrate de tener `"editor.codeActionsOnSave": { "source.fixAll.eslint": true }` en tu configuración de usuario o del workspace.
   Así ESLint arreglará los errores automáticamente al guardar.





Hace falta :npm install eslint @eslint/js globals --save-dev



## 📦 Qué hace exactamente este comando

```bash
npm install eslint @eslint/js globals --save-dev
```

Este comando **NO instala nada globalmente**.
Todo se instala **solo dentro de la carpeta de tu proyecto** (en `node_modules/`), así que no afecta a tu sistema ni a otros proyectos.

### Desglose:

* **`eslint`** → el programa principal que analiza tu código.
* **`@eslint/js`** → contiene las configuraciones base “recomendadas” de ESLint.
* **`globals`** → define variables globales (por ejemplo `process`, `require`, `console`) según el entorno (Node, navegador, etc.).
* **`--save-dev`** → significa que se agregan al bloque `"devDependencies"` en tu `package.json`, o sea:
  👉 son dependencias **solo para desarrollo**, no para producción.

---

## 📁 Qué pasa después de instalar

Después de correr ese comando:

* Se crea o actualiza la carpeta `node_modules/` dentro de tu proyecto.

* Se actualiza el archivo `package.json` con algo así:

  ```json
  "devDependencies": {
    "eslint": "^9.x.x",
    "@eslint/js": "^9.x.x",
    "globals": "^15.x.x"
  }
  ```

* Nada se instala fuera del proyecto (ni en tu sistema global).

---

## 💡 Tip

Si alguna vez quieres verificar si algo está instalado **globalmente**, puedes correr:

```bash
npm list -g --depth=0
```

Y verás una lista de los paquetes globales.
ESLint **solo aparece ahí si tú lo instalas explícitamente con `-g`**, cosa que **no estás haciendo**. ✅

# Reglas mas comunes 

Te explico paso a paso con un ejemplo real de una **regla muy común en proyectos profesionales**, cómo **agregarla**, **probarla** y **ver el resultado**.

---

## 💼 Regla profesional común: `eqeqeq`

### 💡 Qué hace

La regla **`eqeqeq`** exige que uses **comparación estricta (`===` y `!==`)** en lugar de las más débiles (`==` y `!=`).

👉 Esto ayuda a evitar errores sutiles por conversión automática de tipos en JavaScript.
Por ejemplo, en JS:

```js
0 == false // true 😱
0 === false // false ✅
```

Por eso, casi todos los proyectos profesionales (React, Node, TypeScript, etc.) la activan.

---

## ⚙️ Cómo aplicarla en tu `eslint.config.mjs`

Abre tu archivo `eslint.config.mjs` y agrega la regla en la sección `rules`:

```js
import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs}"],
    extends: ["plugin:js/recommended"],
    languageOptions: {
      globals: globals.node,
      sourceType: "commonjs"
    },
    rules: {
      eqeqeq: ["error", "always"], // 🚀 exige === y !==
      semi: ["error", "always"],
      quotes: ["error", "single"]
    }
  }
]);
```

---

## 🧪 Cómo probarla

1. Crea un archivo de prueba, por ejemplo `test.js`:

   ```js
   const x = 5;
   if (x == '5') {  // ❌ usa comparación débil
     console.log('Iguales');
   }
   ```

2. Ejecuta ESLint:

   ```bash
   npx eslint test.js
   ```

3. ESLint te mostrará algo así:

   ```
   test.js
     2:8  error  Expected '===' and instead saw '=='  eqeqeq
   ✖ 1 problem (1 error, 0 warnings)
   ```

4. Si lo corriges a:

   ```js
   const x = 5;
   if (x === '5') { // ✅ comparación estricta
     console.log('Iguales');
   }
   ```

   y vuelves a correr `npx eslint test.js`, ya no mostrará errores.

---

## ⚡ Bonus: que ESLint lo corrija automáticamente

Algunas reglas pueden corregirse con `--fix`, pero `eqeqeq` **no siempre puede hacerlo de forma segura** (porque cambia la lógica del código).
Aun así, puedes ejecutar:

```bash
npx eslint . --fix
```

y ESLint corregirá las reglas que sí lo permitan (como comillas, puntos y comas, espacios, etc.).



## 💼 TOP 10 Reglas de ESLint más usadas profesionalmente

---

### 1️⃣ `eqeqeq`

👉 **Usa comparación estricta (`===` y `!==`)**
Evita errores de comparación por conversión de tipo.

```js
rules: { "eqeqeq": ["error", "always"] }
```

```js
if (x == '5') {} // ❌
if (x === 5) {}  // ✅
```

---

### 2️⃣ `no-unused-vars`

👉 **Prohíbe variables que declaras pero no usas.**
Ayuda a mantener el código limpio.

```js
rules: { "no-unused-vars": ["warn"] }
```

```js
const x = 5; // ❌ nunca usada
console.log(x); // ✅ usada
```

---

### 3️⃣ `semi`

👉 **Obliga o prohíbe el punto y coma al final de las líneas.**
(Empresas grandes suelen exigirlo.)

```js
rules: { "semi": ["error", "always"] }
```

```js
console.log('Hola') // ❌
console.log('Hola'); // ✅
```

---

### 4️⃣ `quotes`

👉 **Controla el tipo de comillas.**
Por convención, la mayoría usa comillas simples `'`.

```js
rules: { "quotes": ["error", "single"] }
```

```js
console.log("hola"); // ❌
console.log('hola'); // ✅
```

---

### 5️⃣ `no-console`

👉 **Evita dejar `console.log()` en producción.**
Útil en proyectos grandes.

```js
rules: { "no-console": ["warn"] }
```

```js
console.log('Debug'); // ⚠️ advertencia
```

---

### 6️⃣ `curly`

👉 **Exige usar llaves `{}` siempre en los bloques `if`, `for`, etc.**
Evita errores por indentación o confusión visual.

```js
rules: { "curly": ["error", "all"] }
```

```js
if (x) console.log(x); // ❌
if (x) { console.log(x); } // ✅
```

---

### 7️⃣ `no-var`

👉 **Prohíbe usar `var`** (obsoleto).
Fuerza el uso de `let` y `const`.

```js
rules: { "no-var": "error" }
```

```js
var x = 5; // ❌
let x = 5; // ✅
```

---

### 8️⃣ `prefer-const`

👉 **Sugiere usar `const` cuando la variable no cambia.**

```js
rules: { "prefer-const": "warn" }
```

```js
let x = 10; // ❌ nunca se reasigna
const x = 10; // ✅
```

---

### 9️⃣ `indent`

👉 **Controla la indentación (espacios o tabs).**
En la mayoría de los equipos se usan 2 espacios.

```js
rules: { "indent": ["error", 2] }
```

```js
function hola() {
console.log('mal'); // ❌
  console.log('bien'); // ✅
}
```

---

### 🔟 `no-trailing-spaces`

👉 **Prohíbe espacios al final de las líneas.**
Mantiene el código más limpio y evita commits innecesarios.

```js
rules: { "no-trailing-spaces": "error" }
```

```js
const x = 5;␣␣ // ❌ (espacios invisibles al final)
const x = 5;   // ✅
```

---

## 🧩 Cómo agregar todas en tu `eslint.config.mjs`

Puedes ponerlas así:

```js
import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs}"],
    extends: ["plugin:js/recommended"],
    languageOptions: {
      globals: globals.node,
      sourceType: "commonjs"
    },
    rules: {
      eqeqeq: ["error", "always"],
      no-unused-vars: ["warn"],
      semi: ["error", "always"],
      quotes: ["error", "single"],
      no-console: ["warn"],
      curly: ["error", "all"],
      no-var: "error",
      prefer-const: "warn",
      indent: ["error", 2],
      "no-trailing-spaces": "error"
    }
  }
]);
```

---

## 🧪 Cómo probarlas

Crea un archivo `test.js` con errores a propósito y ejecuta:

```bash
npx eslint test.js
```

Luego ESLint te mostrará advertencias o errores por cada regla que rompiste.
Si usas VS Code con la extensión **ESLint**, verás los errores **en tiempo real** mientras escribes. 💥 (tengo que tener ENABLE LA extension de eslint en vsCode  

# Excluir de analisis 

Vamos a ver **cómo excluir archivos y carpetas** y cuál es la configuración profesional que suelen usar los proyectos Node/TypeScript.

---

## 1️⃣ Excluir carpetas o archivos

Hay dos formas principales:

### a) Usando `.eslintignore`

Crea un archivo llamado `.eslintignore` en la raíz del proyecto y poné rutas o patrones que querés ignorar. Ejemplo típico:

```
node_modules/
dist/
build/
coverage/
.eslintrc.js
eslint.config.mjs
*.config.js
```

* `node_modules/` → siempre se ignora
* `dist/` o `build/` → código compilado
* `coverage/` → reportes de tests
* Archivos de configuración (opcional, si no querés que ESLint los analice)

> ESLint respeta `.eslintignore` automáticamente en la terminal y también en VS Code.

---

### b) Usando `ignorePatterns` en `.eslintrc.js`

Dentro de tu configuración, podés agregar:

```js
module.exports = {
  root: true,
  ignorePatterns: ["node_modules/", "dist/", "*.config.js", "coverage/"],
  env: {
    node: true,
    es2025: true,
  },
  extends: ["eslint:recommended"],
  rules: {
    eqeqeq: ["error", "always"],
    "no-unused-vars": ["warn"],
    semi: ["error", "always"],
    quotes: ["error", "single"],
    "no-console": ["warn"],
    curly: ["error", "all"],
    "no-var": "error",
    "prefer-const": "warn",
    indent: ["error", 2],
    "no-trailing-spaces": "error",
  },
};
```

> Ventaja: todo queda en un solo archivo y VS Code lo respeta.

---

## 2️⃣ Configuración profesional típica en Node/TypeScript

Los equipos grandes suelen combinar **eslint:recommended** + reglas estrictas de estilo + TypeScript si aplica:

```js
module.exports = {
  root: true,
  ignorePatterns: ["node_modules/", "dist/", "coverage/"],
  env: {
    node: true,
    es2025: true,
  },
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended" // si usás TypeScript
  ],
  parser: "@typescript-eslint/parser", // necesario para TS
  plugins: ["@typescript-eslint"],
  rules: {
    eqeqeq: ["error", "always"],
    "no-unused-vars": ["warn"],
    semi: ["error", "always"],
    quotes: ["error", "single"],
    "no-console": ["warn"],
    curly: ["error", "all"],
    "no-var": "error",
    "prefer-const": "warn",
    indent: ["error", 2],
    "no-trailing-spaces": "error",
    "comma-dangle": ["error", "always-multiline"],
  },
};
```

> Algunas reglas profesionales adicionales que se usan mucho:
>
> * `"no-shadow"` → previene variables con el mismo nombre en scopes anidados
> * `"import/order"` → organiza importaciones
> * `"max-len"` → limita longitud de línea
> * `"consistent-return"` → obliga a retornar valor consistente en funciones

---

## 3️⃣ Tip profesional

* Siempre **ignorar `node_modules` y build/dist**.
* Para **archivos de configuración**, si querés reglas menos estrictas, podés poner **comentarios de ESLint** en el inicio del archivo:

```js
/* eslint-disable */
```

Esto desactiva el lint solo en ese archivo.




# TYPESCRIPT


Vamos a configurar un proyecto **TypeScript + ESLint** desde cero, paso a paso 🧑‍💻

---

## 🧩 1. Crear el proyecto

Primero, crea una carpeta nueva y entra en ella:

```bash
mkdir mi-proyecto-ts
cd mi-proyecto-ts
```

Luego inicializa un proyecto de Node.js:

```bash
npm init -y
```

Esto crea un archivo `package.json`.

---

## ⚙️ 2. Instalar TypeScript

Instala TypeScript y su CLI:

```bash
npm install --save-dev typescript
```

Crea un archivo de configuración de TypeScript:

```bash
npx tsc --init
```

Esto genera un archivo `tsconfig.json`.

Puedes ajustar las opciones, pero para empezar asegúrate de tener algo así:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "CommonJS",
    "strict": true,
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "skipLibCheck": true,
    "outDir": "dist"
  },
  "include": ["src"]
}
```

Luego crea tu carpeta de código:

```bash
mkdir src
echo "console.log('Hola TypeScript');" > src/index.ts
```

---

## 🧹 3. Instalar ESLint

Instala ESLint y los plugins necesarios para TypeScript:

```bash
npm install --save-dev eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin
```

---

## 🧾 4. Inicializar ESLint

Ejecuta:

```bash
npx eslint --init
```

Te hará algunas preguntas interactivas.
Elige las opciones más cercanas a esto:

1. **¿Cómo quieres usar ESLint?** → *To check syntax, find problems, and enforce code style*
2. **¿Qué tipo de módulos usas?** → *CommonJS (require/exports)* o *ESM (import/export)* según tu elección
3. **¿En qué framework trabajas?** → *None of these*
4. **¿Usas TypeScript?** → ✅ *Yes*
5. **¿Dónde corre tu código?** → *Node* (y/o *Browser*, según tu caso)
6. **Formato de configuración** → *JSON* o *JavaScript* (elige JSON si quieres algo simple)

Esto generará un archivo `.eslintrc.json`.

---

## 🧠 5. Configurar `.eslintrc.json`

Asegúrate de que tu configuración se parezca a esta:

```json
{
  "parser": "@typescript-eslint/parser",
  "parserOptions": {
    "ecmaVersion": "latest",
    "sourceType": "module"
  },
  "plugins": ["@typescript-eslint"],
  "extends": [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended"
  ],
  "env": {
    "node": true,
    "es2021": true
  },
  "rules": {
    "@typescript-eslint/no-unused-vars": ["warn"],
    "@typescript-eslint/explicit-function-return-type": "off"
  }
}
```

---

## 🧪 6. Probar ESLint

Para analizar tus archivos TypeScript:

```bash
npx eslint src --ext .ts
```

Si hay errores, ESLint los mostrará en la terminal.

Para **corregir automáticamente** algunos errores:

```bash
npx eslint src --ext .ts --fix
```

---

## 🧰 7. (Opcional) Integración con VS Code

1. Instala la extensión **ESLint** (de Microsoft).
2. Abre tu proyecto y agrega esto a tu configuración de VS Code (`.vscode/settings.json`):

```json
{
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "eslint.validate": ["typescript"]
}
```

Así se corregirá el código automáticamente al guardar.

---
# Nueva forma de config ESlint
 la **nueva forma moderna** de configurar ESLint — es decir, usando **el nuevo sistema de configuración basado en ECMAScript Modules (ESM)** introducido en ESLint v9 (2024).



## 🧠 Qué tienes

Tu archivo `eslint.config.mjs` se ve así:

```js
import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
  },
  tseslint.configs.recommended,
]);
```

Esto es una **configuración modular nueva** (en lugar del viejo `.eslintrc.json`).
Te explico qué hace cada parte 👇

| Parte                                       | Qué hace                                                                      |
| ------------------------------------------- | ----------------------------------------------------------------------------- |
| `import js from "@eslint/js";`              | Importa las reglas recomendadas para JavaScript.                              |
| `import globals from "globals";`            | Permite usar variables globales del navegador y Node sin que ESLint se queje. |
| `import tseslint from "typescript-eslint";` | Importa las configuraciones recomendadas para TypeScript.                     |
| `defineConfig([...])`                       | Combina varias configuraciones en un solo array (ESLint v9+ permite esto).    |

---

## ⚙️ Cómo configurar bien tu proyecto con este sistema

Vamos a hacerlo **paso a paso** desde cero usando `eslint.config.mjs`.

---

### 1️⃣ Instalar dependencias necesarias

Asegúrate de tener todo lo siguiente instalado:

```bash
npm install --save-dev eslint @eslint/js typescript typescript-eslint globals
```

📦 Explicación:

* `eslint` → el linter principal
* `@eslint/js` → reglas oficiales de ESLint para JS
* `typescript` → el compilador TS
* `typescript-eslint` → parser y plugin para TS
* `globals` → define variables globales comunes

---

### 2️⃣ Crear tu archivo de configuración

Crea `eslint.config.mjs` en la raíz del proyecto con este contenido:

```js
// eslint.config.mjs
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  // Configuración base para JS y TS
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    ignores: ["dist/**", "node_modules/**"], // Ignora archivos compilados
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.browser,
      },
    },
  },

  // Reglas recomendadas de ESLint para JS
  js.configs.recommended,

  // Reglas recomendadas de TypeScript
  ...tseslint.configs.recommended,

  // Reglas personalizadas (opcional)
  {
    rules: {
      "@typescript-eslint/no-unused-vars": ["warn"],
      "@typescript-eslint/explicit-function-return-type": "off",
      "no-console": "off",
    },
  },
]);
```

✅ Esto mezcla las configuraciones de JavaScript y TypeScript en una sola.
✅ También ignora `dist` y `node_modules`.

---

### 3️⃣ Probar ESLint

Ejecuta:

```bash
npx eslint src --ext .ts
```

Si hay errores o advertencias, los verás en la consola.
Para corregir automáticamente lo posible:

```bash
npx eslint src --ext .ts --fix
```

---

### 4️⃣ Integrar con VS Code (opcional, pero muy recomendado)

Crea `.vscode/settings.json`:

```json
{
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "eslint.experimental.useFlatConfig": true,
  "eslint.validate": ["typescript", "javascript"]
}
```

---

## ✨ Bonus: Integrar con Prettier

Si quieres que tu código *también se formatee bonito*, instala:

```bash
npm install --save-dev prettier eslint-config-prettier
```

Y agrega al final de `eslint.config.mjs`:

```js
import prettier from "eslint-config-prettier";

export default defineConfig([
  // ...tus otras configuraciones
  prettier, // desactiva reglas de ESLint que chocan con Prettier
]);
```

---


Vamos a crear un **proyecto base completo de TypeScript + ESLint (config moderna)**, listo para usar y entender.

Todo lo que necesitas estará aquí 👇

---

## 🧩 Estructura del proyecto

```
mi-proyecto-ts/
│
├── src/
│   ├── index.ts
│
├── dist/                # salida de compilación
│
├── package.json
├── tsconfig.json
├── eslint.config.mjs
└── .vscode/
    └── settings.json
```

---

## ⚙️ Paso 1: Inicializa el proyecto

En la terminal:

```bash
mkdir mi-proyecto-ts
cd mi-proyecto-ts
npm init -y
```

---

## 🧠 Paso 2: Instalar dependencias

Instala TypeScript y ESLint (versión moderna con soporte para TS):

```bash
npm install --save-dev typescript eslint @eslint/js typescript-eslint globals
```

(⬆️ Solo con eso basta, no necesitas `@typescript-eslint/parser` o `@typescript-eslint/eslint-plugin` por separado, ya que `typescript-eslint` v8+ los incluye.)

---

## 📘 Paso 3: Configurar TypeScript

Crea `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "rootDir": "src",
    "outDir": "dist",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["src"]
}
```

---

## 🧾 Paso 4: Configurar ESLint moderno

Crea `eslint.config.mjs`:

```js
// eslint.config.mjs
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  // Base: archivos a incluir / excluir
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    ignores: ["dist/**", "node_modules/**"],
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.browser,
      },
    },
  },

  // Config recomendada para JS
  js.configs.recommended,

  // Config recomendada para TS (usa spread)
  ...tseslint.configs.recommended,

  // Reglas personalizadas
  {
    rules: {
      "@typescript-eslint/no-unused-vars": ["warn"],
      "@typescript-eslint/explicit-function-return-type": "off",
      "no-console": "off"
    },
  },
]);
```

✅ Esto usa el **nuevo sistema Flat Config** (sin `.eslintrc.*`).

---

## 🧪 Paso 5: Código de prueba

Crea una carpeta `src/` y dentro un archivo `index.ts`:

```ts
// src/index.ts
function saludar(nombre: string) {
  console.log(`Hola, ${nombre}!`);
}

saludar("Mundo");
```

---

## 🚀 Paso 6: Comandos útiles

Agrega estos scripts a tu `package.json`:

```json
{
  "scripts": {
    "build": "tsc",
    "lint": "eslint src --ext .ts",
    "lint:fix": "eslint src --ext .ts --fix"
  }
}
```

Ahora puedes correr:

```bash
npm run lint
npm run lint:fix
npm run build
```

---

## 🧰 Paso 7: Integración con VS Code (opcional, pero recomendado)

Crea `.vscode/settings.json`:

```json
{
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "eslint.experimental.useFlatConfig": true,
  "eslint.validate": ["typescript", "javascript"]
}
```

💡 Así, ESLint corregirá errores automáticamente al guardar.

---

## ✨ Paso 8 (opcional): Añadir Prettier

Para tener formato bonito:

```bash
npm install --save-dev prettier eslint-config-prettier
```

Edita `eslint.config.mjs` y agrega al final:

```js
import prettier from "eslint-config-prettier";

export default defineConfig([
  // ...otras configuraciones
  ...tseslint.configs.recommended,
  prettier, // desactiva reglas que chocan con Prettier
]);
```

Y listo 🎉

---



>ERROR  **Parsing error: File appears to be binary**


## 🚨 Qué significa ese error

El mensaje **“File appears to be binary”** lo lanza ESLint cuando intenta **leer un archivo de texto (como `.ts`)** pero detecta **caracteres no válidos o binarios**, por ejemplo:

* Si el archivo tiene una **codificación extraña** (no UTF-8).
* Si fue guardado con **BOM incorrecto** o **líneas en formato CRLF con bytes corruptos**.
* Si accidentalmente el archivo contiene **datos no textuales** (por ejemplo, lo abriste y pegaste algo de un archivo binario o copiaste contenido con caracteres invisibles).

---

## 🧰 Cómo solucionarlo

### ✅ 1. Verifica la codificación del archivo

Abre `src/index.ts` en tu editor (VS Code, por ejemplo).
En la barra inferior, asegúrate de que diga **UTF-8** (no UTF-16, ni ANSI).

Si no dice UTF-8:

* Haz clic en el indicador de codificación (por ejemplo “UTF-16”).
* Selecciona **“Guardar con codificación…” → UTF-8**.

Guarda y vuelve a probar:

```bash
npx eslint src --ext .ts
```

---

### ✅ 2. Reescribe el archivo (por si tiene bytes dañados)

A veces, el archivo tiene caracteres invisibles al inicio.
Haz esto:

```bash
rm src/index.ts
echo "console.log('Hola TypeScript');" > src/index.ts
```

(o en Windows PowerShell:)

```powershell
echo "console.log('Hola TypeScript');" | Out-File -Encoding utf8 src/index.ts
```

Luego vuelve a correr ESLint.

---

### ✅ 3. Asegúrate de no estar usando binarios dentro de `src/`

Verifica que tu carpeta `src/` **solo contenga archivos `.ts`, `.js`, etc.**,
y no imágenes, PDFs, o archivos binarios.

Puedes verlo así:

```bash
ls src
```

Debe aparecer solo `index.ts` o tus archivos de código.

---

### ✅ 4. Si el error persiste: fuerza el parser de TypeScript

Edita tu `eslint.config.mjs` y agrega dentro de la sección principal:

```js
languageOptions: {
  parser: tseslint.parser,
  parserOptions: {
    project: './tsconfig.json',
  },
  globals: {
    ...globals.node,
    ...globals.browser,
  },
},
```

Esto obliga a ESLint a usar el **parser correcto para TypeScript**.

Ejemplo completo (resumen):

```js
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,ts}"],
    ignores: ["dist/**", "node_modules/**"],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: { project: './tsconfig.json' },
      globals: { ...globals.node, ...globals.browser },
    },
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
]);
```

---

## 🚀 Luego vuelve a probar

```bash
npx eslint src --ext .ts
```

Si todo está bien, ya no debería mostrar el error de archivo binario.

---


## 💡 Por qué el archivo estaba en UTF-16

El problema viene de **cómo tu editor (probablemente VS Code o Notepad)** crea o guarda los archivos.
Te explico los escenarios más comunes 👇

---

### 🔹 1. Windows y el formato UTF-16

En Windows, algunas herramientas **guardan archivos de texto en UTF-16** por defecto (especialmente Notepad o PowerShell antiguos).

Por ejemplo:

* Si creaste el archivo con `echo ... > archivo.ts` desde **PowerShell** (sin usar `-Encoding utf8`),
  → PowerShell guarda el archivo **en UTF-16 LE** (Little Endian).

ESLint espera **texto plano UTF-8**, así que al ver los bytes del UTF-16 (que incluyen `00` intercalados) dice:

> “Este archivo parece binario”.

---

### 🔹 2. Copiar o generar archivos desde otra fuente

Si pegás texto desde un documento de Word, o de un archivo `.txt` hecho con un editor antiguo,
también puede venir con esa codificación UTF-16.

---

### 🔹 3. Cómo evitar que vuelva a pasar

#### 🧰 En Visual Studio Code:

1. Abre el **Command Palette (Ctrl+Shift+P)**
2. Escribe **“Preferences: Open Settings (JSON)”**
3. Agrega esta línea:

```json
"files.encoding": "utf8"
```

Así todos los archivos nuevos se guardarán en UTF-8 por defecto ✅

---

#### 🧰 En PowerShell:

Si usas `echo` o `Out-File`, siempre especificá la codificación:

```powershell
echo "console.log('Hola');" | Out-File -Encoding utf8 src/index.ts
```

---

### 🧠 En resumen:

| Causa                                    | Resultado                      |
| ---------------------------------------- | ------------------------------ |
| PowerShell crea archivos sin `-Encoding` | Guarda en UTF-16               |
| ESLint lee bytes nulos (`00`)            | Cree que el archivo es binario |
| Guardar en UTF-8                         | Soluciona el problema          |

---

# Como usar Eslint ?

Entender *cómo* usar ESLint **más allá de simplemente “que marque errores”** es lo que te lleva al siguiente nivel como programador profesional 💪



## 🧩 1️⃣ Qué hace ESLint realmente

ESLint analiza tu código y lo compara contra **una lista de reglas**.
Cada regla define **un estilo o una práctica recomendada**, por ejemplo:

* ¿Se permiten `console.log`?
* ¿Las variables no usadas deben dar error?
* ¿Hay que usar comillas simples o dobles?
* ¿Las funciones deben tener tipo de retorno explícito?

👉 Cada regla puede configurarse con tres niveles:

| Nivel           | Significado                 |
| --------------- | --------------------------- |
| `"off"` o `0`   | desactivada                 |
| `"warn"` o `1`  | muestra advertencia         |
| `"error"` o `2` | marca error (falla el lint) |

---

## ⚙️ 2️⃣ Dónde se configuran las reglas

En tu archivo `eslint.config.mjs`, en la parte final:

```js
{
  rules: {
    // Ejemplo
    "no-console": "warn", // muestra advertencia si usas console.log
  }
}
```

Cada clave es el **nombre de la regla**, y el valor indica el nivel o configuración.

---

## 🧠 3️⃣ Las reglas más usadas profesionalmente (en TypeScript)

Te dejo una lista **curada y muy usada en proyectos serios**
(React, Node, librerías open source, etc.)

### 🔸 Calidad del código (errores comunes)

```js
"no-unused-vars": "off", // lo maneja TypeScript
"@typescript-eslint/no-unused-vars": ["warn"],
"no-undef": "off", // TypeScript ya lo chequea
"eqeqeq": ["error", "always"], // obliga a usar ===
"no-console": "warn", // evita logs olvidados
"no-debugger": "error",
"curly": ["error", "all"], // siempre usar llaves en if/for/etc.
```

---

### 🔸 Buenas prácticas TypeScript

```js
"@typescript-eslint/explicit-function-return-type": "off", // desactiva obligación de tipar funciones
"@typescript-eslint/no-explicit-any": "warn", // avisa si usas `any`
"@typescript-eslint/no-non-null-assertion": "warn", // avisa por el operador !
"@typescript-eslint/consistent-type-imports": ["warn", { "prefer": "type-imports" }], // fomenta imports limpios
```

---

### 🔸 Estilo de código

(Esta parte a veces se reemplaza con Prettier, pero si no usás Prettier, te sirve mucho.)

```js
"quotes": ["error", "single"], // comillas simples
"semi": ["error", "always"], // punto y coma obligatorio
"indent": ["error", 2], // indentación de 2 espacios
"comma-dangle": ["error", "always-multiline"], // coma al final en arrays/objetos multilínea
"object-curly-spacing": ["error", "always"], // espacio dentro de llaves { foo: bar }
"space-before-function-paren": ["error", "never"],
```

---

### 🔸 Ejemplo completo de bloque `rules`

Podés agregarlo así en tu `eslint.config.mjs`:

```js
{
  rules: {
    // --- Calidad general ---
    "eqeqeq": ["error", "always"],
    "no-console": "warn",
    "no-debugger": "error",
    "curly": ["error", "all"],

    // --- TypeScript ---
    "no-unused-vars": "off",
    "@typescript-eslint/no-unused-vars": ["warn"],
    "@typescript-eslint/no-explicit-any": "warn",
    "@typescript-eslint/no-non-null-assertion": "warn",
    "@typescript-eslint/consistent-type-imports": ["warn", { "prefer": "type-imports" }],

    // --- Estilo ---
    "quotes": ["error", "single"],
    "semi": ["error", "always"],
    "indent": ["error", 2],
    "object-curly-spacing": ["error", "always"],
    "comma-dangle": ["error", "always-multiline"],
    "space-before-function-paren": ["error", "never"],
  }
}
```

---

## 🧩 4️⃣ Cómo saber qué reglas existen

Hay miles 😅, pero las principales vienen de:

| Fuente                   | Qué aporta               | Documentación                                                     |
| ------------------------ | ------------------------ | ----------------------------------------------------------------- |
| **ESLint Core**          | Reglas generales JS      | [eslint.org/docs/rules](https://eslint.org/docs/latest/rules/)    |
| **`@typescript-eslint`** | Reglas específicas de TS | [typescript-eslint.io/rules](https://typescript-eslint.io/rules/) |

✅ Consejo pro:
Cuando veas un error, ESLint te dirá algo como:

```
@typescript-eslint/no-unused-vars
```

Podés buscar ese nombre en [typescript-eslint.io/rules](https://typescript-eslint.io/rules/) y ver ejemplos de cómo configurarlo o desactivarlo.

---

## ⚡ 5️⃣ Cambiar reglas rápido

Si ves una regla que te molesta momentáneamente, podés desactivarla solo para una línea:

```ts
// eslint-disable-next-line no-console
console.log('debug');
```

O para un bloque:

```ts
/* eslint-disable no-console */
console.log('hola');
console.log('chau');
/* eslint-enable no-console */
```

---

 **paquete de reglas base “profesional tipo empresa”** (una configuración equilibrada usada en equipos reales), lista para copiar a tu `eslint.config.mjs`
Incluye lo más usado por equipos de desarrollo (sin volverse molesto).
Perfecto 😎 — te voy a dejar una **configuración profesional y equilibrada de ESLint para TypeScript moderno**, lista para usar en proyectos reales (tanto backend con Node como frontend).

Está pensada para:

* Mantener un código **limpio y consistente**.
* Evitar errores típicos de TypeScript.
* No ser molesta mientras desarrollás (solo marca lo importante).

---

## 🚀 Configuración completa: `eslint.config.mjs`

```js
// eslint.config.mjs
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  // Archivos a incluir
  {
    files: ["**/*.{ts,js,mts,cts,mjs,cjs}"],
    ignores: ["dist/**", "node_modules/**"],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: "./tsconfig.json",
        ecmaVersion: "latest",
        sourceType: "module",
      },
      globals: {
        ...globals.node,
        ...globals.browser,
      },
    },
  },

  // Config base de ESLint
  js.configs.recommended,

  // Config recomendada de TypeScript
  ...tseslint.configs.recommended,

  // 💎 Reglas personalizadas — estilo profesional
  {
    rules: {
      /* --- Calidad general --- */
      "eqeqeq": ["error", "always"], // exige usar === en vez de ==
      "curly": ["error", "all"], // siempre usar llaves en bloques
      "no-debugger": "error",
      "no-console": ["warn", { allow: ["warn", "error"] }], // permite console.warn/error, pero no log
      "no-var": "error",
      "prefer-const": "error",

      /* --- Variables --- */
      "no-unused-vars": "off", // desactivamos el de JS
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],

      /* --- TypeScript --- */
      "@typescript-eslint/explicit-function-return-type": "off",
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-non-null-assertion": "warn",
      "@typescript-eslint/consistent-type-imports": [
        "warn",
        {
          prefer: "type-imports",
          fixStyle: "inline-type-imports",
        },
      ],
      "@typescript-eslint/no-inferrable-types": "off",

      /* --- Estilo (sin Prettier) --- */
      "quotes": ["error", "single"],
      "semi": ["error", "always"],
      "indent": ["error", 2, { SwitchCase: 1 }],
      "object-curly-spacing": ["error", "always"],
      "comma-dangle": ["error", "always-multiline"],
      "arrow-parens": ["error", "always"],
      "space-before-function-paren": ["error", "never"],
      "no-trailing-spaces": "error",
      "eol-last": ["error", "always"],

      /* --- Accesibilidad / Mantenibilidad --- */
      "max-lines": ["warn", { max: 400, skipBlankLines: true, skipComments: true }],
      "complexity": ["warn", 15],
      "max-depth": ["warn", 4],
    },
  },
]);
```

---

## 🧠 Qué hace este setup

| Categoría          | Qué logra                                                        |
| ------------------ | ---------------------------------------------------------------- |
| **Calidad**        | Evita errores de comparación, código sucio o logs olvidados      |
| **TypeScript**     | Avisa si usás `any`, variables sin usar, etc.                    |
| **Estilo**         | Asegura formato consistente (2 espacios, comillas simples, etc.) |
| **Mantenibilidad** | Advierte si una función o archivo se vuelve demasiado complejo   |

---

## ⚙️ Scripts recomendados en `package.json`

```json
"scripts": {
  "lint": "eslint src --ext .ts",
  "lint:fix": "eslint src --ext .ts --fix",
  "build": "tsc"
}
```

---

## 🧩 Opcional: agregar Prettier sin conflicto

Instalá:

```bash
npm install --save-dev prettier eslint-config-prettier
```

Y al final de tu archivo, agregá:

```js
import prettier from "eslint-config-prettier";

export default defineConfig([
  // tus configuraciones anteriores...
  prettier, // desactiva reglas que chocan con Prettier
]);
```

De esta forma, ESLint se encarga de las **reglas lógicas** y Prettier del **formato visual** (espacios, comas, etc.).

---

## ✅ Resultado

Con esta configuración vas a tener un código:

* **Consistente entre todos los devs.**
* **Sin errores comunes.**
* **Con advertencias útiles, no molestas.**

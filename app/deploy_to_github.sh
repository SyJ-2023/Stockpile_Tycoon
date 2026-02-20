#!/bin/bash

# --- Cargar variables de entorno desde .env ---
if [ -f .env ]; then
  echo "Cargando variables desde .env..."
  export $(grep -v '^#' .env | xargs)
fi

# --- Script para Subir Cambios a GitHub ---
# Este script añade todos los cambios actuales, crea un commit
# y lo sube a la rama especificada en GitHub, preservando el historial.

# --- CONFIGURACIÓN ---
# Reemplaza esto con la URL de tu repositorio de GitHub.
GITHUB_URL="https://""${GITHUB_USER}":"${GITHUB_TOKEN}""@github.com/SyJ-2023/Stockpile_Tycoon.git"
BRANCH_NAME="main"

echo "--- Iniciando el proceso de despliegue a GitHub en la rama '$BRANCH_NAME' ---"
echo ""

# 1. Asegurarse de que el repositorio Git esté inicializado y conectado.
if [ ! -d ".git" ]; then
  echo "Paso 1: No se encontró repositorio Git. Inicializando uno nuevo..."
  git init
  git branch -M $BRANCH_NAME
else
  echo "Paso 1: Repositorio Git encontrado."
  git checkout -B $BRANCH_NAME
fi
echo ""

# 2. Conecta tu repositorio local con el de GitHub.
echo "Paso 2: Verificando la conexión con el repositorio remoto..."
if git remote | grep -q "origin"; then
    git remote set-url origin "$GITHUB_URL"
    echo "El remoto 'origin' ya existía, URL actualizada."
else
    git remote add origin "$GITHUB_URL"
    echo "¡Conectado al repositorio remoto en GitHub!"
fi
echo ""

# 2.5 Sincroniza con la rama remota, solo si ya existe.
echo "Paso 2.5: Verificando si la rama remota '$BRANCH_NAME' existe..."
if git ls-remote --exit-code --heads "$GITHUB_URL" "$BRANCH_NAME" > /dev/null 2>&1; then
    echo "La rama remota existe. Sincronizando cambios..."
    # Guarda los cambios locales solo si existen, para evitar errores con 'stash pop'
    if ! git diff-index --quiet HEAD --; then
        git stash
        STASHED=true
    else
        STASHED=false
    fi

    # Intenta hacer pull
    git pull origin $BRANCH_NAME --rebase
    if [ $? -ne 0 ]; then
        echo "⚠️  Error al hacer 'git pull'. Puede haber conflictos que necesites resolver manualmente."
        if [ "$STASHED" = true ]; then
            git stash pop # Intenta recuperar los cambios para que el usuario pueda resolver conflictos.
        fi
        exit 1
    fi

    # Aplica los cambios guardados si es que se guardó algo
    if [ "$STASHED" = true ]; then
        git stash pop
    fi
else
    echo "La rama remota no existe. Se creará en el primer push. Saltando la sincronización."
fi
echo ""

# 3. Añade todos los archivos modificados y nuevos al área de preparación.
echo "Paso 3: Añadiendo todos los cambios al área de preparación (git add .)..."
git add .
echo "¡Archivos añadidos!"
echo ""

# 4. Pide un mensaje para el commit y crea el commit.
echo "Paso 4: Creando un nuevo commit..."
read -p "Por favor, introduce un mensaje para este commit (o presiona Enter para usar uno por defecto): " COMMIT_MESSAGE

# Si el mensaje está vacío, usamos uno por defecto.
if [ -z "$COMMIT_MESSAGE" ]; then
    COMMIT_MESSAGE="Actualización de archivos y funcionalidades"
fi

git commit -m "$COMMIT_MESSAGE"
# Verificamos si el commit se creó o si no había nada que commitear.
if [ $? -eq 0 ]; then
  echo "¡Commit creado exitosamente!"
else
  echo "No se encontraron cambios para commitear. Procediendo a subir commits existentes..."
fi
echo ""

# 5. Sube todos los commits a GitHub.
echo "Paso 5: Subiendo los cambios a la rama '$BRANCH_NAME' en GitHub..."
git push -u origin $BRANCH_NAME
if [ $? -ne 0 ]; then
    echo "❌ Error de autenticación o de red al subir los cambios a GitHub."
    echo "Por favor, verifica que tu GITHUB_USER y GITHUB_TOKEN son correctos y que el token tiene permisos de 'repo'."
    exit 1
fi
echo ""

echo "🎉 --- ¡PROCESO COMPLETADO! --- 🎉"
echo "Tus cambios han sido subidos a GitHub. Revisa tu repositorio para confirmarlo."

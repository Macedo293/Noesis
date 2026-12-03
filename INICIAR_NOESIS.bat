@echo off
echo ==========================================
echo   PREPARANDO O PROJETO NOESIS NO PC LOCAL
echo ==========================================
cd /d "%~dp0web"
echo Instalando dependencias...
call npm install
echo Configurando banco de dados...
call npx prisma generate
echo Iniciando servidor...
start http://localhost:3000
call npm run dev
pause
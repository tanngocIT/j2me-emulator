@echo off
set CLASSPATH=lib\microemulator.jar;bin
if not exist bin mkdir bin

echo Compiling...
javac -cp %CLASSPATH% -d bin src\MainEntry.java
if %errorlevel% neq 0 (
  echo Build failed.
  exit /b %errorlevel%
)
pause
echo Running...
java -cp %CLASSPATH% MainEntry

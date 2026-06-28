# OOMKilled

## What it means
The container was killed because it used 
more memory than its limit allows.

## Why it happens
- Memory limit set too low in deployment
- Application has a memory leak
- Sudden traffic spike consuming extra memory

## How to diagnose
- Run kubectl describe pod <podname>
- Look for OOMKilled in the last state section
- Check memory usage with kubectl top pod

## How to fix
- Increase memory limit in deployment yaml
- Fix memory leak in your application
- Set proper resource requests and limits

## Prevention
Always set memory requests and limits 
for every container.
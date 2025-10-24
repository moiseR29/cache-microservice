# CACHE

This microservice only communicated with a cache layer, in this case Redis.

this repository is in charge of the interaction with redis to resolve the cache layer of the different services.

# How to run

1. set node version (NVM)

```
nvm use
```

2. Install modules

```yarn```

3. Redis

to use the repo, docker is not necessary but it is very helpful.

you can install redis natively or run the command  ```yarn redis``` and create redis with docker.

4. Env

- create and config .env file

```
cat .env.example > .env
```

5. Run

```
yarn start
```
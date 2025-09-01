# eapi

This is still experimental and not published to any package registry yet.

## Purpose

This library allows you to write partial api clients for any rest api you might need. 

index.ts provides a good idea about how to start. 

## How to use 

You do not need to implement all endpoints at once. Start with the most important ones and expand as needed.

You also dont need to instantiate the EAPI class. You can also skip it and directly use the accessEndpoint function. 
However, doing so will require you to pass auth information (e.g. a token) manually.

You can also use any convinience methods from ky, or manual headers or other fetch based InitOptions by passing them in the Options parameter. 


## Iptables Tutorial
List tables with line numbers
```
sudo iptables -L --line-numbers
```

Delete a rule by line number
```
sudo iptables -D INPUT 1
```

Set the policy for the INPUT chain to accept all connections to the server
```
sudo iptables --policy INPUT ACCEPT
```

Set the policy for the INPUT chain to drop all connections coming from IP address to the server
```
sudo iptables -I INPUT -s 10.0.0.1 -j DROP 
```

You can specify the subnet to drop connections from IP address to the server
```
sudo iptables -I INPUT -s 10.0.0.1/24 -j DROP
```

Set the policy for the INPUT chain to drop connections to port 80 and HTTP to the server
```
sudo iptables -I INPUT -p tcp --dport 80 -j DROP
```

## Chains in Iptables
The difference between the INPUT, OUTPUT, and FORWARD chains
- **INPUT**: packets coming from the network and going to your server.
- **OUTPUT**: packets originating from your server and going to the network.
- **FORWARD**: packets forwarded by your server, if/when it acts as a router between different networks.

## Target Options for Firewall Rules
The targets that can be set for a firewall rule are ACCEPT, DROP, QUEUE, or RETURN. 

What do these targets mean:
- **ACCEPT**: let the packet through. 
- **DROP**: drop the packet on the floor. 
- **QUEUE**: pass the packet to userspace. 
- **RETURN**: stop traversing this chain and resume at the next rule in the previous (calling) chain.

Read the [iptables man page](https://linux.die.net/man/8/iptables) if you want more information on using iptables.
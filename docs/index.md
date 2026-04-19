# Netstat Tutorial
This is a guide to use the netstat cli on a Linux server.

## VirtualBox VM Setup
I will use VirtualBox as the VM for Linux Mint. Here are the steps to setup the VM of the Linux Mint server. 

Go to Tools -> Network on VirtualBox. Make sure you are on the *Host-only Networks* tab. If your VirtualBox Host-Only Ethernet Adapter is being used for another VM, click on the *Create* button to create a new VirtualBox Host-Only Ethernet Adapter. In my case, the adapter is called `VirtualBox Host-Only Ethernet Adapter #2`.

![Host-only Networks tab](./images/Host-only_Networks_tab.PNG)

Go to the Settings of the VM. Go to Network -> Adapter 2. Enable the Network Adapter. Set the *Attached to* field to `Host-only Adapter`. Set the *Name* field to the name of the VirtualBox Host-Only Ethernet Adapter. In my case, I set it to `VirtualBox Host-Only Ethernet Adapter #2`

![Host-only Adapter](./images/Host-only_Adapter.PNG)

Install the `openssh-server` package
```
sudo apt install openssh-server -y 
```

Enable the `ssh` service
```
sudo systemctl enable ssh
```

Start the `ssh` service
```
sudo systemctl start ssh
```

Install the `apache2` package for the Apache HTTP server
```
sudo apt install apache2 -y
```

Enable the firewall, `ufw`, on the server
```
sudo ufw enable
```

Configure the firewall to allow SSH 
```
sudo ufw allow ssh
```

Configure the firewall to allow HTTP 
```
sudo ufw allow http
```

Get the IP address of the server with netstat
```
netstat -ie | grep "inet "
```

In my case, the IP address of the server is 192.168.4.3.

SSH into the server with the IP address of the server
```
ssh sage@192.168.4.3
```

## Setup netstat

Install the `net-tools` package to get the netstat program

On Debian and Debian based distros
```
sudo apt install net-tools -y
```

On Red Hat and Red Hat based distros
```
sudo dnf install net-tools -y
```

Check if the netstat program is installed
```
netstat --help
```

## Using netstat

Display a table of all the network interfaces
```
netstat -i
```

Display additional information of all the network interfaces
```
netstat -ie
```

Display the kernel routing tables
```
netstat -r
```

Print the selected information every second continuously
```
netstat -c
```

Show both listening and non-listening sockets
```
netstat -a
```

Show only tcp connections that are listening and non-listening sockets
```
netstat -at
```

Show only udp connections that are listening and non-listening sockets
```
netstat -au
```

Show only tcp connections that are listening sockets
```
netstat -lt
```

Show only udp connections that are listening sockets.
```
netstat -lu
```

Show the PID and the name of the program of each socket
```
netstat -p
```

Show the PID and the name of the program of only TCP connections
```
netstat -atp
```

Show the numerical addresses of only TCP connections that are listening sockets
```
netstat -tnl
```

Show the numerical addresses of only UDP connections that are listening sockets
```
netstat -unl
```

Get connections which have port 22 open and are running SSH by using grep
```
netstat -anp | grep :22
```

Get connections which have port 80 open and are running HTTP by using grep
```
netstat -anp | grep :80
```

Run the command to get the content of https://www.google.com
```
curl https://www.google.com
```

Get connections which have port 443 open and are running HTTPS by using grep
```
netstat -anp | grep :443
```

If you want to get more information on using netstat, you can read the [Netstat man page](https://man7.org/linux/man-pages/man8/netstat.8.html).

## Resources
- [Netstat Commands - Network Administration Tutorial - HackerSploit](https://youtu.be/bxFwpm4IobU?si=W5Hm7nUHpxl4CRHt)
- [Netstat man page](https://man7.org/linux/man-pages/man8/netstat.8.html)
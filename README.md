# crime-mysql
A lightweight, safe, and GTAC native MySQL wrapper.

## Dependencies
This resource depends on [Vortrex's MySQL module](https://github.com/VortrexFTW/mod_mysql). Please follow his [tutorial](https://forum.gtaconnected.com/index.php?topic=106.0) before proceeding.

## Installation
### Manual
- Clone the resource and place it either in the `[crime]` or `resources` directory.
```sh
git clone https://github.com/crimeiv/mysql.git crime-mysql
rm -rf crime-mysql/.git
```
###
- Include it in the resources tag in your `server.xml`.

The resources section of your `server.xml` should look similar to the code below.
```xml
<resources>
    <resource src="crime-mysql" />
</resources>
```

## Configuration
Every configuration option be found at [config.json](https://github.com/crimeiv/mysql/blob/main/config.json).
<?php
/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the installation.
 * You don't have to use the website, you can copy this file to "wp-config.php"
 * and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * Database settings
 * * Secret keys
 * * Database table prefix
 * * ABSPATH
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/
 *
 * @package WordPress
 */

// ** Database settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define('WP_CACHE', true);
define( 'DB_NAME', 'saluciano_rickmorty' );

/** Database username */
define( 'DB_USER', 'saluciano_sayrinix' );

/** Database password */
define( 'DB_PASSWORD', '@run4k4723SLJ' );

/** Database hostname */
define( 'DB_HOST', 'localhost' ); //Mamp usa el puerto 8889 por defecto.

/** Database charset to use in creating database tables. */
define( 'DB_CHARSET', 'utf8mb4' );

/** The database collate type. Don't change this if in doubt. */
define( 'DB_COLLATE', '' );

/**#@+
 * Authentication unique keys and salts.
 *
 * Change these to different unique phrases! You can generate these using
 * the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}.
 *
 * You can change these at any point in time to invalidate all existing cookies.
 * This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define( 'AUTH_KEY',         'xEN<[llX}yokY&:3:os@Bz[3PlPp?Q_}JQ69Q[d2#0m/ ACfCsWT;QBZ :K#W,)n' );
define( 'SECURE_AUTH_KEY',  'J]dRe.d<!0:c@lBk_I`d>r1ikNro<Y.&[gZkv/<D?<@#Y!f,<uKxTF:WYqgJ{:W0' );
define( 'LOGGED_IN_KEY',    'E#w`?Rs6vFHM/aVX*y}GDl_]ykY*87rFFSO@Ma_zl7Dviyt/Bv|@uQ$us+X~t`$.' );
define( 'NONCE_KEY',        'D8uR:0t{sAKl*l6Z@M%g]xR5h~Z@Z~-k6PhM/F::*T2bH_ZR@LL_6<d!_@~X?&~y' );
define( 'AUTH_SALT',        'hm_C,Qn7KZwM%y1bF=*]p r%I1hkV)5F#A(>MCjk U|bV!^N9X{Ix/esB<;Bryvh' );
define( 'SECURE_AUTH_SALT', '~Of5:,zZ(3*?<wE4NPh8u7GUO>]aidMhM ku(6w!7nA/herSr1qHPnfysWIh!3>g' );
define( 'LOGGED_IN_SALT',   'DV{dLXE!n!vX?o_S;XKu>6*X(fwtO:TZwKDl?uzzbp1t+$Wi4qqqNHw9/Y&18cr|' );
define( 'NONCE_SALT',       'e[H~CvwYhKHm+^7l+%qGlM6c]F_D~`)XlBR7RS>?d`3;Xilv:bXW.-#*Z&4)teFj' );

/**#@-*/

/**
 * WordPress database table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 *
 * At the installation time, database tables are created with the specified prefix.
 * Changing this value after WordPress is installed will make your site think
 * it has not been installed.
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/#table-prefix
 */
$table_prefix = 'wp_';

/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the documentation.
 *
 * @link https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/
 */
define( 'WP_DEBUG', true );
define('WP_DEBUG_LOG', true);
define('WP_DEBUG_DISPLAY', true);

/* Add any custom values between this line and the "stop editing" line. */
/*IMPORTANTE: Estas líneas de código deben ir aquí, no más abajo */

//secret key
define('JWT_AUTH_SECRET_KEY', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxOTA1MjAwMyIsIm5hbWUiOiJTYXlyaW5hIElzYWJlbCBMdWNpYW5vIEpvZnJlIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.JJ9C-mSehWoDsarQm4NcWwJTvDNDrL4vioKoxLTp90k');

//Habilitar conexiones mediante CORS
define('JWT_AUTH_CORS_ENABLE', true);

/* That's all, stop editing! Happy publishing. */

/** Absolute path to the WordPress directory. */
if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}

/** Sets up WordPress vars and included files. */
require_once ABSPATH . 'wp-settings.php';



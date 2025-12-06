<?php
/**
 * WordPress Configuration - Gioielli Artigianali
 * 
 * ATTENZIONE: Questo è un template. Rinomina in wp-config.php
 * e compila con i tuoi dati reali.
 */

// ** DATABASE ** //
define( 'DB_NAME', 'wp_gioielli_2025' );
define( 'DB_USER', 'dbuser_gioielli' );
define( 'DB_PASSWORD', 'TUA_PASSWORD_SICURA_QUI' );
define( 'DB_HOST', 'localhost' );
define( 'DB_CHARSET', 'utf8mb4' );
define( 'DB_COLLATE', '' );

/**#@+
 * Authentication Unique Keys and Salts
 * Genera nuove chiavi da: https://api.wordpress.org/secret-key/1.1/salt/
 */
define('AUTH_KEY',         'genera-chiave-unica-qui');
define('SECURE_AUTH_KEY',  'genera-chiave-unica-qui');
define('LOGGED_IN_KEY',    'genera-chiave-unica-qui');
define('NONCE_KEY',        'genera-chiave-unica-qui');
define('AUTH_SALT',        'genera-chiave-unica-qui');
define('SECURE_AUTH_SALT', 'genera-chiave-unica-qui');
define('LOGGED_IN_SALT',   'genera-chiave-unica-qui');
define('NONCE_SALT',       'genera-chiave-unica-qui');
/**#@-*/

// ** WordPress Database Table prefix ** //
$table_prefix = 'wp_';

// ** Debug Mode (DISABILITA in produzione!) ** //
define( 'WP_DEBUG', false );
define( 'WP_DEBUG_LOG', false );
define( 'WP_DEBUG_DISPLAY', false );

// ** Memory Limits (aumenta se necessario) ** //
define( 'WP_MEMORY_LIMIT', '256M' );
define( 'WP_MAX_MEMORY_LIMIT', '512M' );

// ** SSL/HTTPS ** //
define( 'FORCE_SSL_ADMIN', true );
if ( isset($_SERVER['HTTP_X_FORWARDED_PROTO']) && 
     $_SERVER['HTTP_X_FORWARDED_PROTO'] === 'https' ) {
    $_SERVER['HTTPS'] = 'on';
}

// ** File Permissions ** //
define( 'FS_CHMOD_DIR', ( 0755 & ~ umask() ) );
define( 'FS_CHMOD_FILE', ( 0644 & ~ umask() ) );

// ** Disabilita Editor File (SICUREZZA) ** //
define( 'DISALLOW_FILE_EDIT', true );

// ** Disabilita XML-RPC (se non necessario) ** //
add_filter( 'xmlrpc_enabled', '__return_false' );

// ** Auto-Save Posts ** //
define( 'AUTOSAVE_INTERVAL', 160 );

// ** Post Revisions ** //
define( 'WP_POST_REVISIONS', 5 );

// ** Empty Trash ** //
define( 'EMPTY_TRASH_DAYS', 30 );

// ** WooCommerce Specifico ** //
define( 'WC_LOG_THRESHOLD', 'error' );

// ** Multilingua WPML ** //
define( 'ICL_LANGUAGE_CODE', 'it' );

// ** That's all, stop editing! ** //
if ( ! defined( 'ABSPATH' ) ) {
    define( 'ABSPATH', dirname( __FILE__ ) . '/' );
}
require_once ABSPATH . 'wp-settings.php';
?>

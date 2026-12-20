package com.mediguide;

import java.sql.*;
import java.nio.charset.StandardCharsets;
import org.springframework.core.io.ClassPathResource;

// Explicit opt-in for one dedicated, empty MySQL schema. Never switch databases.
final class CloudDatabase {
    static void initialize() throws Exception {
        try (Connection c = DriverManager.getConnection(System.getenv("DB_URL"),
                System.getenv("DB_USER"), System.getenv("DB_PASSWORD"));
             Statement s = c.createStatement()) {
            if (c.getCatalog() == null || c.getCatalog().isBlank())
                throw new SQLException("Select a database in DB_URL.");
            try (ResultSet rs = s.executeQuery("SHOW TABLES")) {
                if (rs.next()) return;
            }
            String script = new ClassPathResource("sql/setup.sql").getContentAsString(StandardCharsets.UTF_8);
            // The bundled script has no semicolons inside string literals.
            for (String sql : script.substring(script.indexOf("CREATE TABLE departments")).split(";")) {
                if (!sql.isBlank()) s.execute(sql);
            }
        }
    }
}

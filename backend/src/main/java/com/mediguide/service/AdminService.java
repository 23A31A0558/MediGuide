package com.mediguide.service;

import com.mediguide.entity.Admin;
import com.mediguide.repository.AdminRepository;
import java.security.*;
import java.util.Base64;
import javax.crypto.SecretKeyFactory;
import javax.crypto.spec.PBEKeySpec;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Service;

@Service
public class AdminService implements CommandLineRunner {
    private final AdminRepository admins;

    public AdminService(AdminRepository admins) {
        this.admins = admins;
    }

    private byte[] derive(String password, byte[] salt) {
        PBEKeySpec spec = new PBEKeySpec(password.toCharArray(), salt, 600000, 256);
        try {
            return SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256").generateSecret(spec).getEncoded();
        } catch (GeneralSecurityException ex) {
            throw new IllegalStateException(ex);
        } finally {
            spec.clearPassword();
        }
    }

    // Provision only once. Restarting must never reset a password.
    @Override
    public void run(String... args) {
        if (admins.count() > 0) return;
        String password = System.getenv("ADMIN_PASSWORD");
        if (password == null || password.isBlank() || password.length() < 12 || password.length() > 128)
            throw new IllegalStateException("Set ADMIN_PASSWORD to 12–128 characters on first start.");
        byte[] salt = new byte[16];
        new SecureRandom().nextBytes(salt);
        var encoder = Base64.getEncoder();
        Admin admin = new Admin();
        admin.username = "admin";
        admin.passwordHash = encoder.encodeToString(salt) + ":" + encoder.encodeToString(derive(password, salt));
        admins.save(admin);
    }

    public boolean matches(String username, String password) {
        var account = admins.findByUsername(username);
        if (account.isEmpty()) return false;
        String[] parts = account.get().passwordHash.split(":");
        var decoder = Base64.getDecoder();
        return MessageDigest.isEqual(decoder.decode(parts[1]), derive(password, decoder.decode(parts[0])));
    }
}

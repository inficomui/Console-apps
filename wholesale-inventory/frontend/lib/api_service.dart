
import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:flutter_secure_storage/flutter_secure_storage.dart';

class ApiService {
  static const String baseUrl = 'http://192.168.1.4:5000/api';

  static const FlutterSecureStorage storage =
      FlutterSecureStorage();

  // LOGIN
  static Future<Map<String, dynamic>> login(
    String email,
    String password,
  ) async {
    try {
      final response = await http.post(
        Uri.parse('$baseUrl/auth/login'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({
          'email': email.trim(),
          'password': password,
        }),
      );

      final result = jsonDecode(response.body);

      if (response.statusCode == 200 && result['success'] == true) {
        await storage.write(
          key: 'auth_token',
          value: result['token'],
        );

        return {
          'success': true,
          'data': result['data'],
          'message': result['message'],
        };
      }

      return {
        'success': false,
        'message': result['message'] ?? 'Login failed',
      };
    } catch (error) {
      return {
        'success': false,
        'message': 'Cannot connect to server. Check your internet connection.',
      };
    }
  }

  // GET CURRENT USER
  static Future<Map<String, dynamic>> getMe() async {
    try {
      final token = await storage.read(key: 'auth_token');

      if (token == null) {
        return {'success': false, 'message': 'Please log in again'};
      }

      final response = await http.get(
        Uri.parse('$baseUrl/auth/me'),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer $token',
        },
      );

      final result = jsonDecode(response.body);

      return result;
    } catch (error) {
      return {
        'success': false,
        'message': 'Unable to fetch user details',
      };
    }
  }

  // GET SAVED TOKEN
  static Future<String?> getToken() async {
    return await storage.read(key: 'auth_token');
  }

  // LOGOUT
  static Future<void> logout() async {
    await storage.delete(key: 'auth_token');
  }
}

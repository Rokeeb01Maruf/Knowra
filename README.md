# Knowra API Documentation

> **Development host** : `http://127.0.0.1:8000/api/v1`\
> **Production host** : `https://api-knowra.vercel.app`/

### Content Type

 For JSON requests (so far all are json requests):

```json
content-Type : application/json
```

## Authentication 

> endpoint prefix : `/auth` /

### Enpoints :
**Sign Up**
``` http
POST /signup
```
##### Body
``` json
{
    first_name : "John",
    last_name : "Doe",
    email : "johndoe@example.com"
    password : "********"
}
```

##### Success
**201 created**

```json
{
    success: true,
    message: "email verfication code sent successfully",
    data: { 
        id : user-id(uuid)
    }
}
```

##### Errors
**400 bad request**

```json
{
    success: false,
    message: "bad request",
    errors:[{
            "expected": "string",
            "code": "invalid_type",
            "path": [
                "first_name"
            ],
            "message": "Invalid input: expected string, received undefined"
        }]
}
```
**409 conflict**

```json
{
    success: false,
    message: "user already exist",
    errors: "user already signup with this email"
}
```
**500 internal server error**

```json
{
    success: false,
    message: "internal server error",
    errors: "server failed to register user"
}
```
___
__Verify Email__
``` http
PATCH /verify
```
##### Body
``` json
{
    id : "user_id(uuid)",
    otp : "six digit otp"
}
```

##### Success
**200 success**

```json
{
    success: true,
    message: "email verified successfully",
    data: { 
        id : user-id(uuid),
        tokens : {
            access : "access_token"
        }
    }
}
```

##### Errors
**400 bad request**

```json
{
    success: false,
    message: "bad request",
    errors:[{
            "expected": "string",
            "code": "invalid_type",
            "path": [
                "id"
            ],
            "message": "Invalid input: expected string, received undefined"
        }]
}
```
**400 bad request**

```json
{
    success: false,
    message: "bad request",
    errors: "invalid or expired otp"
}
```

**500 internal server error**

```json
{
    success: false,
    message: "internal server error",
    errors: "server failed to verify user"
}
```

___
__Resend Email Verification otp__
``` http
PATCH /email/resend
```
##### Body
``` json
{
    email : "johndoe@example.com"
}
```

##### Success
**200 success**

```json
{
    success: true,
    message: "otp resent successfully if user with this email exists",
    data: { 
        id : user-id(uuid),
    }
}
```

##### Errors
**400 bad request**

```json
{
    success: false,
    message: "bad request",
    errors: "email already verified"
}
```
**403 bad request**

```json
{
    success: false,
    message: "forbidden",
    errors: "you cannot perform this action"
}
```
**429 too many request**

```json
{
    success: false,
    message: "too many requests",
    errors: "please wait for a while before requesting another otp"
}
```

**500 internal server error**

```json
{
    success: false,
    message: "internal server error",
    errors: "server failed to resend otp"
}
```

___
__Sign in__
``` http
POST /signin
```
##### Body
``` json
{
    email : "johndoe@example.com",
    password : "your-password"
}
```

##### Success
**200 success**

```json
{
    success: true,
    message: "user signin successfully",
    data: { 
        id : user-id(uuid),
        tokens : {
            access : "access_token"
        }
    }
}
```

##### Errors
**400 bad request**

```json
{
    success: false,
    message: "bad request",
    errors: "invalid email or password"
}
```
**403 bad request**

```json
{
    success: false,
    message: "forbidden",
    errors: "pls verify your email first before signing in"
}
```
**403 bad request**

```json
{
    success: false,
    message: "forbidden",
    errors: "you cannot perform this action"
}
```

**500 internal server error**

```json
{
    success: false,
    message: "internal server error",
    errors: "server failed to sign user in"
}
```
____

**Password reset request**
``` http
POST /password/request
```
##### Body
``` json
{
    email : "johndoe@example.com",
}
```

##### Success
**200 success**

```json
{
    success: true,
    message: "password reset otp has been sent to email if user with this email   exists",
    data: {}
}
```

##### Errors

**400 Bad request**
```json
{
    success: false,
    message: "bad request",
    errors: "please verify your email first"
}
```
**403 Forbidden**
```json
{
    success: false,
    message: "forbidden",
    errors: "you cannot perform this action"
}
```
**429 Too many requests**
```json
{
    success: false,
    message: "too many requests",
    errors: "please wait for a while before requesting another otp"
}
```
**500 Internal server error**
```json
{
    success: false,
    message: "internal server error",
    errors: "server failed to send password reset otp"
}
```
**Password request verify**
``` http
POST /password/verify
```
##### Body
``` json
{
    email : "johndoe@example.com",
    otp : "six digit otp"
}
```

##### Success
**200 success**

```json
{
    success: true,
    message: "otp verified successfully",
    data: {
        id: "user-id",
        token: "password reset token"
    }
}
```

##### Errors

**400 Bad request**
```json
{
    success: false,
    message: "bad request",
    errors: "invalid or expired token"
}
```
**500 Internal server error**
```json
{
    success: false,
    message: "internal server error",
    errors: "server failed to verify token"
}
```
**Password reset**
``` http
PATCH /password/reset
```
##### Body
``` json
{
    token : "password reset token",
    password : "your new password"
}
```

##### Success
**200 success**

```json
{
    success: true,
    message: "password reset successfully",
    data: {}
}
```

##### Errors

**400 Bad request**
```json
{
    success: false,
    message: "bad request",
    errors: "invalid or expired token"
}
```
**500 Internal server error**
```json
{
    success: false,
    message: "internal server error",
    errors: "server failed to reset password"
}
```
**Password change**
``` http
PATCH /password/change
```
##### Headers
```json
authorization : Bearer <token>
```


##### Body
``` json
{
    old_password : "your old password",
    new_password : "your new password"
}
```

##### Success
**200 success**

```json
{
    success: true,
    message: "password updated successfully",
    data: {}
}
```

##### Errors

**400 Bad request**
```json
{
    success: false,
    message: "bad request",
    errors: "pls provide a correct password"
}
```
**403 Forbidden**
```json
{
    success: false,
    message: "forbidden",
    errors: "you cannot perform this action"
}
```
**500 Internal server error**
```json
{
    success: false,
    message: "internal server error",
    errors: "server failed to change password"
}
```
**Signout**
``` http
POST /refresh
```

##### Success
**200 success**

```json
{
    success: true,
    message: "token refreshed successfully",
    data: {
        id: user.id,
        tokens : {
            access : tokens.access
        }
    }
}
```

##### Errors

**400 Bad request**
```json
{
    success : false,
    message : "bad request",
    errors : "invalid or expired token"
}
```
**500 Internal server error**
```json
{
    success: false,
    message: "internal server error",
    errors: "server failed to refresh user token"
}
```
**Signout**
``` http
POST /signout
```
##### Headers
```json
authorization : Bearer <token>
```

##### Success
**200 success**

```json
{
    success : true,
    message : "user signed out successfully",
    data : {}
}
```

##### Errors

**400 Bad request**
```json
{
    success : false,
    message : "bad request",
    errors : "invalid or expired token"
}
```
**500 Internal server error**
```json
{
    success: false,
    message: "internal server error",
    errors: "server failed to sign out user"
}
```
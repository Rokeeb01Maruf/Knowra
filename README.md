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
----
----
## Profiles

> endpoint prefix : `/users` 

### Enpoints :
**Create profile**
``` http
POST /profile
```
##### Headers
```json
authorization : Bearer <token>
```
##### Body
```json
formdata
{
    bio: "string",
    project_title: string | undefined,
    project_description: string | undefined,
    project_link: string,
    language_name: string,
    language_level: ["beginner", "intermediate", "advance"],
    skill_category: string,
    skill_name: string,
    skill_level: ["beginner", "intermediate", "advance"],
    image: "project image",
    cover: "image",
    profile: "image"
}
```

##### Success
**201 created**

```json
{
    success : true,
    message : "profile created successfully",
    data : {}
}
```

##### Errors

**409 conflict**
```json
{
    success : false,
    message : "conflict",
    errors : "a profile for this user already exists"
}
```
**500 Internal server error**
```json
{
    success : false,
    message : "internal server error",
    errors : "server failed to create user profile"
}
```
----
**Get skill categories**
``` http
GET /categories
```
##### Headers
```json
authorization : Bearer <token>
```
##### Success
**200 successful**

```json
{
    success : true,
    message : "profile created successfully",
    data : {
        categories : [{list of categories}]
    }
}
```

##### Errors

**500 Internal server error**
```json
{
    success : false,
    message : "internal server error",
    errors : "server failed to fetch categories"
}
```
----
**Get my profile data**
``` http
GET /profiles/me
```
##### Headers
```json
authorization : Bearer <token>
```
##### Success
**200 successful**

```json
{
    success : true,
    message : "user's profile retrieved successfully",
    data : {
        id : ProfileId,
        bio : "string",
        profile_url : "string",
        cover_url : "string,
        skills : [
            list of skills
        ],
        projects : [
            list of projects
        ],
        languages : [
            list of languages
        ]
        user : {
            id : "user_id"
            first_name : "string",
            last_name : "string"
        }
    }
}
```

##### Errors

**404 profile not found**
```json
{
    success : false,
    message : error.message,
    errors : "no users profile was found" 
}
```
**500 Internal server error**
```json
{
    success : false,
    message : "internal server error",
    errors : "server failed to retrieve user's data"
}
```
----
**Get user's profile data**
``` http
GET /profiles/:profileId
```
##### Headers
```json
authorization : Bearer <token>
```
##### Success
**200 successful**

```json
{
    success : true,
    message : "user's profile retrieved successfully",
    data : {
        id : ProfileId,
        bio : "string",
        profile_url : "string",
        cover_url : "string,
        skills : [
            list of skills
        ],
        projects : [
            list of projects
        ],
        languages : [
            list of languages
        ]
        user : {
            id : "user_id"
            first_name : "string",
            last_name : "string"
        }
    }
}
```

##### Errors

**404 profile not found**
```json
{
    success : false,
    message : error.message,
    errors : "no users profile was found" 
}
```
**500 Internal server error**
```json
{
    success : false,
    message : "internal server error",
    errors : "server failed to retrieve user's data"
}
```

**Create new skill**
``` http
POST /skill
```
##### Headers
```json
authorization : Bearer <token>
```
##### Body
```json

{
    categoryId: "skill category Id",
    name: string,
    level: ["beginner", "intermediate", "advance"]
}
```

##### Success
**201 created**

```json
{
    success : true,
    message : "skill created successfully",
    data : {}
}
```

##### Errors

**404 not found**
```json
{
    success : false,
    message : "not found",
    errors : "related profile or category not found"
}
```
**409 conflict**
```json
{
    success : false,
    message : "bad request",
    errors : "skill already exists"
}
```
**500 Internal server error**
```json
{
    success : false,
    message : "internal server error",
    errors : "server failed to create skill"
}
```
---
**Create new language**
``` http
POST /language
```
##### Headers
```json
authorization : Bearer <token>
```
##### Body
```json

{
    name: string,
    level: ["beginner", "intermediate", "advance"]
}
```

##### Success
**201 created**

```json
{
    success : true,
    message : "language created successfully",
    data : {}
}
```

##### Errors

**404 not found**
```json
{
    success : false,
    message : "not found",
    errors : "related profile or category not found"
}
```
**409 conflict**
```json
{
    success : false,
    message : "conflict",
    errors : "language already exists"
}
```
**500 Internal server error**
```json
{
    success : false,
    message : "internal server error",
    errors : "server failed to create language"
}
```
---
**Update profile info**
``` http
PATCH /profile
```
##### Headers
```json
authorization : Bearer <token>
```
##### Body
```json

{
    profile : "profile image(optional)"
    cover : "cover image (optional)",
    bio : "bio (optional)"
}
```

##### Success
**200 successful**

```json
{
    success : true,
    message : "profile updated successfully",
    data : {}
}
```

##### Errors

**404 not found**
```json
{
    success : true,
    message : "not found",
    errors : "users profile was not found"
}
```

**500 Internal server error**
```json
{
    success : false,
    message : "internal server error",
    errors : "server failed to update profile"
}
```
---
**Update user skills**
``` http
PATCH /skills/:skillId
```
##### Headers
```json
authorization : Bearer <token>
```
##### Body
```json

{
    categoryId: "skill category Id (optional)",
    name: "string(optional)",
    level: ["beginner", "intermediate", "advance"]"(optional)"
}
```

##### Success
**200 successful**
```json
{
    success : true,
    message : "user skills updated successfully",
    data : {}
}
```

##### Errors

**404 not found**
```json
{
    success : true,
    message : "not found",
    errors : "users skill was not found"
}
```

**500 Internal server error**
```json
{
    success : false,
    message : "internal server error",
    errors : "server failed to update skills"
}
```
---
**Update user language**
``` http
PATCH /languages/:languageId
```
##### Headers
```json
authorization : Bearer <token>
```
##### Body
```json

{
    name: "string(optional)",
    level: ["beginner", "intermediate", "advance"]"(optional)"
}
```

##### Success
**200 successful**
```json
{
    success : true,
    message : "user language updated successfully",
    data : {}
}
```
##### Errors

**404 not found**
```json
{
    success : true,
    message : "not found",
    errors : "users language was not found"
}
```

**500 Internal server error**
```json
{
    success : false,
    message : "internal server error",
    errors : "server failed to update language"
}
```
-----
**Create new project**
``` http
POST /project
```
##### Headers
```json
authorization : Bearer <token>
```
##### Body
```json
formdata
{
    project : "project image"
    title: string,
    description: "project description(optional)",
    link : "project link(optional)"
}
```

##### Success
**201 created**

```json
{
    success : true,
    message : "project created successfully",
    data : {}
}
```

##### Errors

**400 bad request**
```json
{
    success : false,
    message : "bad request",
    errors : "please provide a valid image"
}
```
**500 Internal server error**
```json
{
    success : false,
    message : "internal server error",
    errors : "server failed to create new project"
}
```
-----
**Update project**
``` http
PATCH /projects/:projectId
```
##### Headers
```json
authorization : Bearer <token>
```
##### Body
```json
formdata
{
    project : "project image(optional)"
    title: "string(optional)",
    description: "project description(optional)",
    link : "project link(optional)"
}
```

##### Success
**200 successful**

```json
{
    success : true,
    message : "project updated successfully",
    data : {}
}
```

##### Errors

**404 bad request**
```json

{
    success : true,
    message : "not found",
    errors : "users project was not found"
}
```
**500 Internal server error**
```json
{
    success : false,
    message : "internal server error",
    errors : "server failed to update project"
}
```
-----
**get user projects**
``` http
GET /projects/:profileId?page=1&limit=20
```
##### Headers
```json
authorization : Bearer <token>
```

##### Success
**200 successful**

```json
{
    success : true,
    message : "users projects retrieved successfully",
    data : {
        projects : projects,
        paginations_data : paginations
    }
}
```
##### Errors

**500 Internal server error**
```json
{
    success : false,
    message : "internal server error",
    errors : "server failed to fetch profile projects"
}
```
-----
**get my projects**
``` http
GET /projects?page=1&limit=20
```
##### Headers
```json
authorization : Bearer <token>
```

##### Success
**200 successful**

```json
{
    success : true,
    message : "users projects retrieved successfully",
    data : {
        projects : projects,
        paginations_data : paginations
    }
}
```
##### Errors

**500 Internal server error**
```json
{
    success : false,
    message : "internal server error",
    errors : "server failed to fetch profile projects"
}
```

---
**Update user basic info**
``` http
PATCH /info
```
##### Headers
```json
authorization : Bearer <token>
```
##### Body
```json

{
    first_name : "string(optional)",
    last_name : "string(optional)"
}
```

##### Success
**200 successful**
```json
{
    success : true,
    message : "users info updated successfully",
    data : {}
}
```
##### Errors

**404 not found**
```json
{
    success : true,
    message : "not found",
    errors : "users data was not found"
}
```

**500 Internal server error**
```json
{
    success : false,
    message : "internal server error",
    errors : "server failed to update user info"
}
```

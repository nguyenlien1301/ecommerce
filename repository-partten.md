# Repository pattern

-- Repository pattern là một mẫu thiết kế (design pattern) giúp tách biệt logic truy vẫn dữ liệu khỏi logic nghiệp vụ của ứng dụng. Repo hoạt động như một **lớp trung gian** giữa ứng dụng và db, giúp quản lý và truy xuất dữ liệu một cách có tổ chức, dễ bảo trì hơn.

## **Câu trúc**

Một repo thường bao gồm:

1. **Entry (Model)**: Đại diện cho bảng trong db (vd: `User`, `Post`,...).
2. **Repo**: Cài đặt logic truy vấn dữ liệu (sử dụng ORM như Prisma, TypeORM, Sequelize,...).
3. **Service Layer**: Gọi repo để thực hiện các thao tác với db mà ko phụ thuộc vào ORM cụ thể.

Có thể có nhiều biến thể của Repo Pattern, chia nhỏ các thành phần ra hơn nữa như `Repo Interface`, `Repo Implemention`,... Nhưng cơ bản thì cấu trúc sẽ như trên. Tuỳ thuộc vào stype code của team cũng như quy mô dự án.

> Đừng tìm các tốt nhất, hãy tìm cái phù hợp nhất.

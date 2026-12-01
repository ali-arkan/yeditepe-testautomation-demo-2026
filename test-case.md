Yeditepe Üniversitesi Bilgisayar Mühendisliği ders planında CSE 492 dersinin bilgilerini Playwright ile doğrulayan testler yazmak istiyorum

önemli: site bot korumalı. Aynı tarayıcı oturumunda ikinci bir sayfaya geçince "Verify you are human" doğrulaması çıkıyor. Bu yüzden iki AYRI test yaz, her test yalnızca bir sayfa açsın, satıra tıklayıp sayfa değiştirme.

test 1 - ders planı:
1- web sayfasına gir: https://mdbf.yeditepe.edu.tr/en/computer-engineering-department/courses
2- ders planı tablosunda "CSE492" satırını bul
3- satırda aşağıdakileri doğrula:

ENGINEERING PROJECT
10.00

test 2 - ders detayı:
1- web sayfasına gir: https://akts.yeditepe.edu.tr/web/Ects/CourseDetail?BID=189&DID=5678&G=1&PID=214&Y=8&Z=Z
2- sayfada aşağıdakileri doğrula:

Ders Kodu
CSE492
Akts
10.00
Haftalık Ders Planı, 11. hafta
"TEST" kelimesi geçiyor

testleri tests/ui/ altına yaz ve başlığına @yeditepe etiketini ekle

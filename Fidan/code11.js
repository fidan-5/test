// Task 11: Yaşa görə insanın kateqoriyasını müəyyən edən proqram
// Ədəd müsbət olmalıdır.
// 18-dən az → “Yeniyetmə”
// 18–64 arası → “Yetkin”
// 65 və yuxarı → “Yaşlı”
let age = 100;
if (age > 0) {
   if (age < 18) {
        console.log(" yeniyetme ");
    }
   else if ( 18< age < 65) {
        console.log(" yetkin ");
    }
   else if ( age >65 ) {
        console.log(" yasli ");
    }
}
else {
    console.log("Duzgun yas daxil edin ");
}
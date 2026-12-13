// بيانات الملخصات التجريبية: عدل هنا الاسم والصورة والوصف والمدة.
// id رقم فريد لكل فيديو. animeId رقم الأنمي في MyAnimeList (للصورة الاحتياطية).
const videos = [
    {
        "id": 1,
        "title": "ملخص هجوم العمالقة",
        "en": "Attack on Titan",
        "cat": "أكشن",
        "date": "2024-06-18",
        "length": "42:18",
        "quality": "1080p",
        "desc": "رحلة في عالم تحيط به الأسوار، حيث يكافح البشر من أجل البقاء.",
        "imageUrl": "https://images3.alphacoders.com/814/814957.jpg",
        "animeId": 16498,
        "fallbackImage": "https://images3.alphacoders.com/814/814957.jpg"
    },
    {
        "id": 2,
        "title": "ملخص هنتر × هنتر",
        "en": "Hunter x Hunter",
        "cat": "مغامرات",
        "date": "2024-05-21",
        "length": "58:32",
        "quality": "1080p",
        "desc": "مغامرة بحث واختبارات وصداقة في عالم الصيادين.",
        "imageUrl": "https://getwallpapers.com/wallpaper/full/b/8/a/882876-hunter-hunter-wallpapers-1920x1080-for-mac.jpg",
        "animeId": 11061,
        "fallbackImage": "https://getwallpapers.com/wallpaper/full/b/8/a/882876-hunter-hunter-wallpapers-1920x1080-for-mac.jpg"
    },
    {
        "id": 3,
        "title": "ملخص ديث نوت",
        "en": "Death Note",
        "cat": "غموض",
        "date": "2024-04-04",
        "length": "36:44",
        "quality": "720p",
        "desc": "صراع ذكاء وغموض حول دفتر يغير مصائر البشر.",
        "imageUrl": "https://occ-0-806-299.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABdjhfG9P0SJOvlHE356KCdAGwSdaayFQ0EucsrIKNl474reBBQkvCol1AhXbY7wyZzWjD2XTcsT28vFk8IRVj5VEVdavOS4K7FEY.jpg?r=e54",
        "animeId": 1535,
        "fallbackImage": "https://occ-0-806-299.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABdjhfG9P0SJOvlHE356KCdAGwSdaayFQ0EucsrIKNl474reBBQkvCol1AhXbY7wyZzWjD2XTcsT28vFk8IRVj5VEVdavOS4K7FEY.jpg?r=e54"
    },
    {
        "id": 4,
        "title": "ملخص ناروتو",
        "en": "Naruto",
        "cat": "أكشن",
        "date": "2024-03-08",
        "length": "1:12:06",
        "quality": "1080p",
        "desc": "قصة نينجا يسعى لتحقيق حلمه رغم الصعوبات.",
        "imageUrl": "https://www.animeclick.it/prove/upload/img/News53644.jpg",
        "animeId": 1735,
        "fallbackImage": "https://www.animeclick.it/prove/upload/img/News53644.jpg"
    },
    {
        "id": 5,
        "title": "ملخص ون بيس",
        "en": "One Piece",
        "cat": "مغامرات",
        "date": "2024-02-14",
        "length": "49:15",
        "quality": "720p",
        "desc": "رحلة بحرية بحثا عن الكنز والمغامرة والحرية.",
        "imageUrl": "https://static.animecorner.me/2025/06/1750286916-8e4c83860c49976587fe4d9d126c85dd.png",
        "animeId": 21,
        "fallbackImage": "https://static.animecorner.me/2025/06/1750286916-8e4c83860c49976587fe4d9d126c85dd.png"
    },
    {
        "id": 6,
        "title": "ملخص فول ميتال ألكيميست",
        "en": "Fullmetal Alchemist",
        "cat": "خيال",
        "date": "2024-01-09",
        "length": "54:02",
        "quality": "1080p",
        "desc": "أخوان يبحثان عن وسيلة لاستعادة ما فقداه في عالم الكيمياء.",
        "imageUrl": "https://miro.medium.com/v2/resize%3Afit%3A1400/0%2AYKcZhpfvK43CJCrI",
        "animeId": 5114,
        "fallbackImage": "https://miro.medium.com/v2/resize%3Afit%3A1400/0%2AYKcZhpfvK43CJCrI"
    }
];

// التصنيفات المتاحة في المكتبة
const categories = ["الكل", "أكشن", "مغامرات", "غموض", "خيال"];

// عناوين الملخصات المفقودة
const missingTitles = ["ملخصات الأنميات الكلاسيكية", "ملخصات المواسم القديمة", "النسخ عالية الجودة"];

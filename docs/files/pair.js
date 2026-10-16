"use strict";
require("events").setMaxListeners(100000);
const process = require("process");
const fs = require("fs");
const path = require("path");
const readline = require("readline");
const md5_module = require("./md5.js");

const args = process.argv.slice(2);
const file_path = args[3];
const team_type = Number(args[0]);
const output_file_path = args[4];
const acc = Number(args[1]);
const sieve = Number(args[2]);
const sieve_screen = Number(args[5]);
const sieve_group = Number(args[6]);
const max_num = Number(args[7]);

const file_content = fs.readFileSync(file_path, "utf-8");
const lines = file_content.split("\n");

const results = [];
var verbose = true;
if (args.includes("--silent") || args.includes("-s")) {
    verbose = false;
}

if (!fs.existsSync(file_path)) {
    console.log("工具错误，请与开发者联系。错误信息: 输入文件不存在");
    process.exit(0);
}

async function main() {
    var target;
    target = ['luogu.com.cn/paste/q9h8sdzk@Shabby_fish++Riddikulus Cft~F`gf@Shabby_fish',
'Accio #LD5MtqO8@Shabby_fish++Therefore #acwRLW7RO@Shabby_fish',
'<ζε>-6kumvoe2@ReturnVoid++<γν>-e5m3usa8@ReturnVoid',
'aaa 5.gf\'#2@shadowT++yyy 1d\'^y]U@shadowT',
'前尘如梦 UYGMHRNX@LuoTianyi++ilem ?MJxj&<^@LuoTianyi',
'力气 30#zxQ4y6@仙蛊屋++挽澜 0#lbmWrL@仙蛊屋',
'<ζε>-fhepgq2n@ReturnVoid++<δγ>-2y8tkiju@ReturnVoid',
'0000001k0cMp9JI@aaa++0000001DuKtKYYr@aaa',
'如月澪 $0498yNuN@爱++糍粑姐 #06fJFRN2@爱',
'1^GNC.%F@Hell++1f67~3l}@Hell',
'Hiyajo_Maho #CXdZDxIQRV@🥒++Kiriyama_tadasuke cklwbHDpkk@🥒',
'Red OT<{f2=v}67w@流浪冒险者++Tirn y_[yNJ#jq\"9r@流浪冒险者',
'↩️↖️↗️↕️↪️↕️↕️↘️↔️↩️⤴️➡️@新纪元++7oV3mo4L5qzjgla@新纪元',
'feapkHz9fVeYUl9@XJ联队++OqQokGheNbpvy9D@XJ联队',
'秋菊 mcrP7gX?shadow@魔++伊甸 en5QiIQ?shadow@魔',
'のちべりぐぜん@新纪元++⑨-MXgoCOds6Glu@新纪元',
'氯化钠 8UJMGcZ@fx++冬村四织 #0864333336683@fx',
'Obsession #EYNIZRX@Unbound++冥府默客 789572444596@Unbound',
'七七 #EUEMIGPI@暗黑突击++青木丽华 #IGZMGWUI@暗黑突击',
'铃瑚-MMZDNGCIZAOS3P0@Squall++Christian COLEMAN 9.374143947365375@Squall',
'10l-DYWg@Hell++1asw5mAp@Hell',
'睡得正香，脚抽筋了 #00HNv3SH@爱++防昏睡·用兽王 #08lXHKNL@爱',
'愞㢯老海@昀澤++碧歧砚杭@昀澤',
'nXAsBGsjpc8t@Afterglow++三气归来 fg7puGTD2raj@Afterglow',
'神谷紫苑 #EUKSOXAA@暗黑突击++吸血魔兽 #OPZDENED@暗黑突击',
'湖心 ASOQHHFWL@TigerStar++虚空托腮 IALPCNAIA@TigerStar',
'𝛝𝟖𝛌𝟑𝛒𝛙𝛙@昀澤++𝚭𝚯𝚰𝟗𝚽𝟓𝚹𝚮@昀澤',
'虚空咦 aubHluOMPElA@芒萁++《宋正攘疾》@芒萁',
'Pray kxtsMobhMzey@橙红耀阳++Seben CCyDvA3QjbHf@橙红耀阳',
'=8AAh72hQ1DWwaZ@XJ联队++7eDAtZbnBN5R31>@XJ联队',
'末otW7sfqOze@807139++末AFavv2iUUA@807139',
'锋利Ⅴ EGZPVQMY@TigerStar++雾山惟助 BAAOVADZ@TigerStar',
'灀瑈篆狓鵃@四象柯++冷酷.僵直 cVh|1;Rl@四象柯',
'0000000RsY6L2Wn@aaa++0000005dj3ealJd@aaa',
'Wakaba_mutsumi #WDmikbTndr@🥒++豹邻跑恒 #ytRNzqQCmO@🥒',
'凿险hYHZhGJqD@candle++权计WN13vmJnn@candle',
'0000003FzAO7HhL@aaa++0000004zsX0ITJH@aaa',
'孤鸿-搀蝯侯碿@涵虚++星垂-谒籛珇曜@涵虚',
'時の魔法 #JOmFlppbzv@🥒++Kuouji_alice RQjZVeBMVC@🥒',
'潮汐-糖藷愠颏@涵虚++风驰-xtxxgwcb@涵虚',
'三日月羽奈 #XWJPVQOQT@无惨++三日月羽奈 BZz4K63@无惨'];
    var duiyou;
    if (team_type == 2) {
        duiyou = [
'0000005WuxfrjJ0@aaa+diy[90,91,94,97,88,99,87,351]{\"SklIron\": 21,\"SklCounter\": 7,\"SklIce\": 14,\"SklThunder\": 9,\"SklExchange\": 26,\"SklSummon\": 7,\"SklZombie\": 16,\"SklDisperse\": 60}',
'0000004zsX0ITJH@aaa+diy[98,86,92,94,77,95,90,314]{\"SklZombie\": 12,\"SklReflect\": 19,\"SklClone\": 22,\"SklSlow\": 7,\"SklProtect\": 29,\"SklAccumulate\": 3,\"SklDisperse\": 1,\"SklIron\": 72,\"SklReraise\": 50}',
'竞唆芳杰@Hell+diy[89,91,95,95,86,98,94,350]{\"SklCharge\": 3,\"SklShadow\": 2,\"SklIron\": 5,\"SklZombie\": 27,\"SklDisperse\": 13,\"SklRapid\": 29,\"SklSlow\": 56,\"SklReflect\": 22,\"SklDefend\": 9,\"SklReraise\": 10,\"SklProtect\": 8}',
'秋菊 mcrP7gX?shadow@魔+diy[91,92,95,88,95,97,76,354]{\"SklProtect\": 17,\"SklRapid\": 5,\"SklZombie\": 26,\"SklCounter\": 27,\"SklDisperse\": 86,\"SklUpgrade\": 6}',
'月涌-菖项沉弦@涵虚+diy[79,78,96,85,99,98,92,343]{\"SklCritical\": 7,\"SklZombie\": 13,\"SklProtect\": 31,\"SklDefend\": 17,\"SklHeal\": 1,\"SklIron\": 74,\"SklShield\": 42}',
'milkΙлЯωΦПΞΣъЭ@lzk+diy[95,86,94,89,85,89,87,343]{\"SklExchange\": 14,\"SklClone\": 22,\"SklSummon\": 10,\"SklCounter\": 6,\"SklSlow\": 46,\"SklReraise\": 77}',
'土豆不等式 QPBPMQNW@Squall+diy[93,66,80,89,92,90,96,336]{\"SklRapid\": 2,\"SklCurse\": 2,\"SklMerge\": 5,\"SklSlow\": 44,\"SklIron\": 66,\"SklShield\": 3,\"SklProtect\": 52,\"SklReraise\": 60}',
'翼装绘想家.曬鷑艍@四象霄+diy[94,89,99,90,87,95,77,342]{\"SklPoison\": 13,\"SklFire\": 10,\"SklSlow\": 6,\"SklDisperse\": 14,\"SklUpgrade\": 2,\"SklHide\": 8,\"SklIron\": 68,\"SklProtect\": 65}',
'Obsession #EYNIZRX@Unbound+diy[95,86,92,97,79,88,87,363]{\"SklShield\": 17,\"SklRapid\": 24,\"SklExchange\": 8,\"SklFire\": 1,\"SklCharge\": 13,\"SklHeal\": 5,\"SklIron\": 76,\"SklReraise\": 22}',
'涂愿烄鮈鵢@四象柯+diy[90,72,89,88,80,96,92,373]{\"SklRevive\": 15,\"SklBerserk\": 22,\"SklAssassinate\": 4,\"SklReflect\": 13,\"SklCounter\": 18,\"SklDisperse\": 6,\"SklHaste\": 92,\"SklZombie\": 36}',
'とツウヨゆプピリうくぱニのずぐぶちテろえウ@Squall+diy[90,78,86,79,76,94,95,356]{\"SklReraise\": 11,\"SklZombie\": 16,\"SklHide\": 7,\"SklClone\": 22,\"SklExchange\": 17,\"SklIron\": 70,\"SklCounter\": 62,\"SklUpgrade\": 37}',
'恣瑶姬 EHCM8fE*@四象柯+diy[94,67,91,98,73,96,89,368]{\"SklBerserk\": 2,\"SklClone\": 4,\"SklCritical\": 3,\"SklUpgrade\": 11,\"SklCounter\": 37,\"SklQuake\": 17,\"SklDisperse\": 6,\"SklHaste\": 92}',
'0000002ssmLbpvY@aaa+diy[88,90,93,91,97,93,95,334]{\"SklReraise\": 12,\"SklIce\": 35,\"SklSummon\": 8,\"SklIron\": 12,\"SklHeal\": 23,\"SklQuake\": 72,\"SklProtect\": 38}',
'1f67~3l}@Hell+diy[97,93,85,86,79,92,90,362]{\"SklHaste\": 10,\"SklExchange\": 4,\"SklSlow\": 1,\"SklIron\": 9,\"SklClone\": 52,\"SklCounter\": 24,\"SklReraise\": 74}',
'非想天则 GPZKTT5U@Squall+diy[93,86,97,92,90,94,87,366]{\"SklIce\": 10,\"SklDefend\": 14,\"SklThunder\": 9,\"SklHeal\": 3,\"SklDisperse\": 62,\"SklReflect\": 22,\"SklCounter\": 12}',
'🟠🟢🟩🔴🟠🟧🔵🟣🟫🟧🔴🟨@新纪元+diy[93,92,97,85,83,95,85,332]{\"SklMerge\":22,\"SklShield\":12,\"SklExchange\":32,\"SklReraise\":25,\"SklReflect\":7,\"SklDisperse\":48,\"SklIron\":48}'
];
    } else if (team_type == 1) {
duiyou=[
'^o^ Fm$UD2EM@KODU大好人+diy[61,88,97,94,91,94,80,344]{\"SklPoison\":19,\"SklAbsorb\":1,\"SklUpgrade\":21,\"SklClone\":1,\"SklAssassinate\":92,\"SklMerge\":56}',
'⑨-MXgoCOds6Glu@新纪元+diy[62,93,95,85,98,92,94,327]{\"SklCounter\":8,\"SklZombie\":5,\"SklAssassinate\":90,\"SklHide\":10,\"SklMerge\":49}',
'1^GNC.%F@Hell+diy[54,91,93,90,90,94,89,342]{\"SklHide\":1,\"SklPoison\":6,\"SklDefend\":12,\"SklClone\":2,\"SklMerge\":15,\"SklAssassinate\":96,\"SklZombie\":26}',
'Wispy #6uttTRg@Arcadia+diy[78,92,93,55,97,92,84,354]{\"SklUpgrade\":13,\"SklHeal\":8,\"SklCharm\":5,\"SklAssassinate\":94,\"SklHide\":6,\"SklZombie\":46,\"SklShield\":26}',
'永劫回归#118486227619108@TigerStar+diy[63,87,97,54,81,91,84,360]{\"sklHalf\": 6,\"SklSlow\": 9,\"SklAccumulate\": 3,\"SklAssassinate\": 100,\"SklMerge\": 72}',
'伊甸 en5QiIQ?shadow@魔+diy[55,88,91,82,85,93,85,350]{\"SklCounter\":8,\"SklAssassinate\":100,\"SklReraise\":3,\"SklZombie\":16,\"SklMerge\":52}',
'Hell 迚昫餅@名字竞技场+diy[54,82,92,60,94,89,90,321]{\"SklQuake\":1,\"SklShield\":10,\"SklDefend\":5,\"SklCounter\":2,\"SklAssassinate\":100,\"SklReraise\":3,\"SklMerge\":52,\"SklUpgrade\":30}',
'镜华 CWXJVQRP@公主连结+diy[61,80,98,95,90,93,89,318]{\"SklQuake\":4,\"SklShadow\":3,\"SklAccumulate\":10,\"SklRevive\":26,\"SklMerge\":60,\"SklAssassinate\":90}',
'Tirn y_[yNJ#jq\"9r@流浪冒险者+diy[71,83,98,69,93,96,92,351]{\"SklCharm\":2,\"SklShadow\":16,\"SklAssassinate\":88,\"SklDefend\":14,\"SklZombie\":40}',
'Kuouji_alice fEhChpbSwh@🥒+diy[68,72,98,83,86,94,82,353]{\"SklZombie\": 10,\"SklMerge\": 13,\"SklAbsorb\": 3,\"SklAssassinate\": 98,\"SklShield\": 55}',
'00000040k0wLBzO@aaa+diy[81,93,84,73,86,97,84,314]{\"SklZombie\":11,\"SklRevive\":14,\"SklAssassinate\":90,\"SklDefend\":30,\"SklShield\":78}',
'🍊🍑🍆🥕🥑🥬🥜🍆🥕🍆🍅🍇🥒🍌🍒@🥒+diy[46,86,98,68,93,83,92,343]{\"SklHide\": 2,\"SklDefend\": 10,\"SklShield\": 13,\"SklHeal\": 2,\"SklAssassinate\": 88,\"SklDisperse\": 66}',
'糍粑姐 #06fJFRN2@爱+diy[42,94,98,60,90,95,92,328]{\"SklMerge\":16,\"SklCharm\":8,\"SklCounter\":9,\"SklExchange\":2,\"SklAbsorb\":3,\"SklDisperse\":19,\"SklAssassinate\":64,\"SklClone\":80}',
'Wakaba_mutsumi #ELilDYtGbU@🥒+diy[53,92,97,83,95,93,94,340]{\"SklRevive\":10,\"SklUpgrade\":21,\"SklCharge\":1,\"SklDefend\":26,\"SklAssassinate\":88,\"SklCounter\":14}'
]
        
    }  else if (team_type == 3) {
duiyou=[
    '0000006NTVJWbvH@aaa+diy[95,83,92,90,99,97,88,360]{\"SklSummon\": 2,\"SklBerserk\": 1,\"SklUpgrade\": 4,\"SklReraise\": 19,\"SklDefend\": 15,\"SklDisperse\": 82,\"SklCounter\": 16}',
'秋菊 mcrP7gX?shadow@魔+diy[91,92,95,88,95,97,76,354]{\"SklProtect\": 17,\"SklRapid\": 5,\"SklZombie\": 26,\"SklCounter\": 27,\"SklDisperse\": 86,\"SklUpgrade\": 6}',
'0000003FzAO7HhL@aaa+diy[46,72,93,81,92,95,97,355]{\"SklCharge\": 3,\"sklHalf\": 22,\"SklReraise\": 8,\"SklHide\": 2,\"SklClone\": 22,\"SklIce\": 12,\"SklQuake\": 90,\"SklUpgrade\": 16,\"SklMerge\": 34}',
'莉莉霍瓦特 H9UEBBVD@Squall+diy[71,84,97,62,94,93,92,343]{\"SklMerge\": 14,\"SklUpgrade\": 25,\"SklHide\": 3,\"SklSummon\": 2,\"SklProtect\": 22,\"SklClone\": 30,\"sklHalf\": 56,\"SklQuake\": 82}',
'00000052qRHvFoy@aaa+diy[80,85,90,99,95,92,91,357]{\"SklThunder\": 4,\"SklIce\": 9,\"SklReraise\": 20,\"SklCharge\": 16,\"sklHalf\": 52,\"SklCounter\": 77}',
'九十九八桥 6G6GIGLI@Squall+diy[59,84,92,88,95,98,89,342]{\"SklCharm\": 6,\"SklAssassinate\": 17,\"SklThunder\": 2,\"SklExchange\": 1,\"SklPoison\": 7,\"SklHide\": 8,\"SklShadow\": 6,\"SklProtect\": 7,\"SklQuake\": 94,\"SklZombie\": 44}',
'雾山惟助 BAAOVADZ@TigerStar+diy[72,95,94,81,98,85,92,353]{\"SklDefend\": 18,\"SklSlow\": 1,\"SklReraise\": 10,\"SklCharge\": 9,\"SklQuake\": 68,\"SklDisperse\": 80}',
'仙尊 $WVFmI7B@powerful+diy[83,97,95,92,98,87,96,351]{\"SklDefend\": 4,\"SklAccumulate\": 13,\"SklUpgrade\": 10,\"SklIron\": 7,\"SklMerge\": 16,\"SklDisperse\": 19,\"SklQuake\": 72}',
'牙四 xX4hHzW@fx+diy[68,92,91,81,97,97,91,352]{\"SklAssassinate\": 36,\"SklDefend\": 25,\"SklPoison\": 1,\"SklZombie\": 13,\"SklCurse\": 5,\"SklBerserk\": 29,\"SklClone\": 16,\"SklQuake\": 78}',
'刷屏托腮 FXLNIBHI@TigerStar+diy[76,88,88,92,90,98,98,354]{\"SklFire\": 2,\"SklMerge\": 19,\"SklAccumulate\": 10,\"SklIce\": 11,\"SklQuake\": 78,\"SklDefend\": 44}',
'0000000Pf9A4Rkz@aaa+diy[60,85,93,92,94,93,89,326]{\"SklHide\": 9,\"SklUpgrade\": 5,\"SklClone\": 11,\"SklProtect\": 2,\"SklQuake\": 98,\"SklMerge\": 50}',
'ⅱ 3ze5v8h@新纪元+diy[85,86,97,88,95,99,90,333]{\"SklExchange\": 10,\"sklHalf\": 92,\"SklReraise\": 13,\"SklMerge\": 17}',
'opWS>O76kKbeyzp@XJ联队+diy[73,85,97,91,95,98,90,335]{\"SklBerserk\": 5,\"SklSummon\": 2,\"SklZombie\": 5,\"SklQuake\": 88,\"SklMerge\": 28}',
'0000004oLzv1Inq@aaa+diy[97,81,94,91,89,95,90,347]{\"sklHalf\": 29,\"SklThunder\": 9,\"SklIron\": 8,\"SklPoison\": 7,\"SklQuake\": 82,\"SklCounter\": 21}',
'Mira_Hacia_El_Cielo #gJEftkUaX@Shabby_fish+diy[98,73,94,93,66,96,87,303]{\"SklReflect\": 17,\"SklUpgrade\": 12,\"SklShadow\": 2,\"SklReraise\": 3,\"SklAccumulate\": 13,\"SklHide\": 9,\"SklBerserk\": 5,\"SklRapid\": 88,\"SklMerge\": 64}',
'媳瞒己深@昀澤+diy[94,90,98,83,93,89,91,335]{\"SklCritical\": 20,\"SklIce\": 4,\"SklDefend\": 29,\"SklHide\": 11,\"SklProtect\": 17,\"sklHalf\": 96}',
'碧落-錈薅眯暯@涵虚+diy[88,91,96,91,99,94,97,332]{\"SklCharm\": 4,\"SklDisperse\": 6,\"SklExchange\": 8,\"sklHalf\": 82,\"SklZombie\": 26}',
'gaDUGvcLjf3adAl@XJ联队+diy[89,90,97,93,95,89,87,342]{\"SklHeal\": 12,\"SklCharge\": 11,\"SklCurse\": 18,\"SklShield\": 8,\"SklIron\": 80,\"SklReraise\": 52}',
'蔚黄鸟.狼刃 yJ0Ne*1js@四象柯+diy[98,92,95,96,90,90,88,360]{\"SklHide\": 6,\"SklIron\": 5,\"SklZombie\": 11,\"SklSlow\": 13,\"SklDisperse\": 7,\"SklCharge\": 25,\"SklBerserk\": 7,\"SklRapid\": 76}',
'u75hvWl7-ryx6EL@新纪元+diy[71,78,94,98,93,96,91,345]{\"SklCurse\": 8,\"SklAccumulate\": 19,\"SklQuake\": 80,\"SklMerge\": 11,\"SklHide\": 6,\"SklZombie\": 25,\"SklProtect\": 2,\"SklReflect\": 8}',
'珠洲岛有栖 SZZUXUIISDDH@Asunder+diy[81,87,95,95,94,84,86,351]{\"SklRevive\": 17,\"SklZombie\": 4,\"SklUpgrade\": 10,\"SklAccumulate\": 15,\"SklHide\": 19,\"SklQuake\": 92}',
'虚境-4xtrv36e@涵虚+diy[86,96,92,81,97,89,98,346]{\"SklBerserk\": 11,\"sklHalf\": 31,\"SklRevive\": 8,\"SklFire\": 6,\"SklDisperse\": 88,\"SklMerge\": 28}',
'0000001Ki24AVw0@aaa+diy[96,88,84,92,95,97,87,345]{\"sklHalf\": 70,\"SklReflect\": 7,\"SklReraise\": 48,\"SklProtect\": 48}',
'0000005HETaH4tB@aaa+diy[98,88,94,94,83,99,87,327]{\"SklReraise\": 7,\"SklExchange\": 3,\"SklHide\": 8,\"SklCritical\": 3,\"SklMerge\": 4,\"SklHaste\": 8,\"sklHalf\": 64,\"SklCounter\": 68}'

]

} else if (team_type == 4) {
duiyou=[
'milkΙлЯωΦПΞΣъЭ@lzk+diy[95,86,94,89,85,89,87,343]{\"SklExchange\": 14,\"SklClone\": 22,\"SklSummon\": 10,\"SklCounter\": 6,\"SklSlow\": 46,\"SklReraise\": 77}',
'前尘如梦 UYGMHRNX@LuoTianyi+diy[90,90,97,95,91,88,71,337]{\"SklRevive\": 8,\"SklHide\": 6,\"SklThunder\": 5,\"SklDefend\": 1,\"SklClone\": 62,\"SklReraise\": 66,\"SklUpgrade\": 52}',
'Kotori jVg4KQW5h@candle+diy[95,76,90,85,81,86,93,331]{\"SklRevive\": 2,\"SklSlow\": 16,\"SklCurse\": 5,\"SklClone\": 62,\"SklDefend\": 2,\"SklUpgrade\": 22,\"SklReraise\": 78}',
'五箭谏函哄@昀澤+diy[96,66,90,87,86,92,92,289]{\"SklSlow\": 8,\"SklUpgrade\": 11,\"SklExchange\": 11,\"SklRevive\": 31,\"SklClone\": 70,\"SklReraise\": 78}',
'0000003AeTw5YVJ@aaa+diy[73,67,91,91,69,83,93,351]{\"SklClone\": 33,\"SklAssassinate\": 2,\"SklCharm\": 78,\"SklDefend\": 9,\"SklReraise\": 82}',
'\'Yz|AS}@Hell+diy[67,82,91,81,76,95,93,357]{\"SklHide\": 9,\"SklClone\": 25,\"SklShield\": 4,\"SklUpgrade\": 27,\"SklReraise\": 38,\"SklSlow\": 96}',
'咲夜 oswFmWcG@Squall+diy[85,70,90,84,75,99,95,321]{\"SklIce\": 1,\"SklExchange\": 4,\"SklClone\": 18,\"SklCharm\": 90,\"SklReraise\": 77}',
'rN #415997879987@新纪元+diy[83,72,90,90,97,82,80,329]{\"SklHide\": 5,\"SklRevive\": 4,\"SklUpgrade\": 18,\"SklThunder\": 3,\"SklClone\": 22,\"SklCurse\": 78,\"SklReraise\": 90}',
'光YLqKf5rv9EU9lnc@Squall+diy[87,82,92,70,77,97,90,381]{\"SklShadow\": 86,\"SklShield\": 6,\"SklZombie\": 1,\"SklReflect\": 8,\"SklHide\": 56}',
'aaa 瀭嬣嶹@名字竞技场+diy[64,70,81,80,82,95,91,346]{\"SklFire\": 2,\"SklExchange\": 39,\"SklBerserk\": 2,\"SklClone\": 90,\"SklCounter\": 10,\"SklUpgrade\": 12,\"SklReraise\": 72}',
'⑦ j9AUkzf@新纪元+diy[92,82,90,88,69,83,96,310]{\"SklSlow\": 24,\"SklUpgrade\": 4,\"SklCharm\": 14,\"SklClone\": 68,\"SklReraise\": 86}',
'0000004zsX0ITJH@aaa+diy[98,86,92,94,83,95,90,314]{\"SklZombie\": 12,\"SklReflect\": 19,\"SklClone\": 22,\"SklSlow\": 7,\"SklProtect\": 29,\"SklAccumulate\": 3,\"SklDisperse\": 1,\"SklIron\": 72,\"SklReraise\": 50}',
'とツウヨゆプピリうくぱニのずぐぶちテろえウ@Squall+diy[90,78,86,79,76,94,95,356]{\"SklReraise\": 11,\"SklZombie\": 16,\"SklHide\": 7,\"SklClone\": 22,\"SklExchange\": 15,\"SklIron\": 70,\"SklCounter\": 62,\"SklUpgrade\": 37}',
'蓝原椿 QUEUPRLAOFMS@Asunder+diy[96,80,91,58,75,94,88,313]{\"SklCharm\": 4,\"SklIron\": 8,\"SklExchange\": 19,\"SklHeal\": 27,\"SklClone\": 70,\"SklReflect\": 16,\"SklReraise\": 92}',
'Fengshen ONVWTGMPNCKV@nan+diy[73,89,99,93,76,95,86,327]{\"SklClone\": 17,\"SklIron\": 2,\"SklShield\": 4,\"SklDisperse\": 5,\"SklDefend\": 3,\"SklExchange\": 7,\"SklSlow\": 84,\"SklReraise\": 62}',
'Arlan8is 嗡反逸蕉@四象柯+diy[94,93,89,96,91,89,81,323]{\"SklReflect\": 26,\"SklClone\": 25,\"SklUpgrade\": 15,\"SklCounter\": 11,\"SklIron\": 7,\"SklCharm\": 27,\"sklHalf\": 24,\"SklReraise\": 76}',
]   
} else if (team_type == 5) {
duiyou=[
'Accio #LD5MtqO8@Shabby_fish+diy[49,81,95,84,57,93,95,313]{\"SklRapid\": 4,\"SklZombie\": 5,\"SklRevive\": 24,\"SklUpgrade\": 23,\"SklCharge\": 20,\"SklClone\": 66,\"SklCharm\": 80}',
'luogu.com.cn/paste/q9h8sdzk@Shabby_fish+diy[45,93,89,64,67,96,94,364]{\"SklClone\": 32,\"SklRevive\": 33,\"SklProtect\": 11,\"SklUpgrade\": 23,\"SklFire\": 6,\"SklPoison\": 2,\"SklCharge\": 20,\"SklCharm\": 84}',
'市之濑莉佳 $01GvZaj6@爱+diy[50,93,88,72,69,94,96,299]{\"SklReraise\":19,\"SklRevive\":37,\"SklShield\":9,\"SklBerserk\":7,\"SklProtect\":20,\"SklClone\":76,\"SklCharm\":66,\"useless\":0}',
'白夜零 r5ZEegF@无惨+diy[70,98,90,71,50,86,94,273]{\"SklCounter\": 8,\"SklProtect\": 32,\"SklMerge\": 1,\"SklHide\": 16,\"SklRevive\": 7,\"SklShield\": 4,\"SklThunder\": 8,\"SklClone\": 81,\"SklCharm\": 94}',
'0000006dolh406w@aaa+diy[85,71,97,66,45,99,95,320]{\"SklHide\": 10,\"SklClone\": 35,\"SklDefend\": 16,\"SklUpgrade\": 13,\"SklCurse\": 17,\"SklSlow\": 4,\"SklProtect\": 85,\"SklCharm\": 77}',
'ilem ?MJxj&<^@LuoTianyi+diy[89,95,94,62,48,93,92,293]{\"SklExchange\": 18,\"SklRevive\": 41,\"SklUpgrade\": 11,\"SklRapid\": 7,\"SklClone\": 68,\"SklProtect\": 19,\"SklDefend\": 12,\"SklReraise\": 71}',
'CtC7gL9JNpvNpOl@新纪元+diy[90,92,99,57,61,98,86,337]{\"SklHide\":1,\"SklMerge\":20,\"SklUpgrade\":28,\"SklReflect\":18,\"SklProtect\":15,\"SklShadow\":10,\"SklClone\":68,\"SklReraise\":79,\"useless\":0}',
'Felix CQACSVGRXSAT@nan+diy[43,83,89,62,94,86,95,306]{\"SklRevive\": 5,\"SklZombie\": 2,\"SklReraise\": 32,\"SklClone\": 94,\"SklAssassinate\": 88}',
'糍粑姐 #06fJFRN2@爱+diy[42,94,97,60,90,95,92,328]{\"SklMerge\": 16,\"SklCharm\": 8,\"SklCounter\": 9,\"SklExchange\": 2,\"SklAbsorb\": 3,\"SklDisperse\": 19,\"SklAssassinate\": 64,\"SklClone\": 80}',
'jJyRduWv7Wy7HEf@新纪元+diy[54,85,89,76,90,88,98,330]{\"SklShield\": 1,\"SklProtect\": 4,\"SklRevive\": 26,\"SklSlow\": 22,\"SklAccumulate\": 6,\"SklReflect\": 9,\"SklDisperse\": 12,\"SklClone\": 54,\"SklAssassinate\": 94}',
'莉莉霍瓦特 H9UEBBVD@Squall+diy[71,84,97,62,94,93,92,343]{\"SklMerge\": 14,\"SklUpgrade\": 25,\"SklHide\": 3,\"SklSummon\": 2,\"SklProtect\": 22,\"SklClone\": 30,\"sklHalf\": 56,\"SklQuake\": 82}',
'兴味萧然山鸡照影属垣有耳@昀澤+diy[65,85,89,57,74,96,94,317]{\"SklClone\":49,\"SklCharm\":34,\"SklDisperse\":5,\"SklUpgrade\":4,\"SklAssassinate\":3,\"SklRevive\":14,\"SklSlow\":98}',
'涵虚不等式 PFVKEUPBU@TigerStar+diy[89,85,88,77,48,96,97,327]{\"SklClone\": 13,\"SklCharm\": 7,\"SklDefend\": 10,\"SklHeal\": 5,\"SklExchange\": 3,\"SklShadow\": 92,\"SklShield\": 9,\"SklReflect\": 12}',
'<ζε>-fhepgq2n@ReturnVoid+diy[87,93,86,62,48,95,82,294]{\"SklDefend\": 15,\"SklRevive\": 19,\"SklZombie\": 18,\"SklProtect\": 4,\"SklClone\": 48,\"SklReraise\": 2,\"SklShadow\": 84,\"SklUpgrade\": 14}',
'↙️⬅️⤵️⬇️⬆️↩️⤵️➡️⬅️↩️↙️⤴️@新纪元+diy[45,92,82,74,63,90,91,332]{\"SklExchange\": 14,\"SklClone\": 30,\"SklHaste\": 10,\"SklHide\": 13,\"SklReflect\": 8,\"SklShadow\": 86,\"SklZombie\": 19,\"SklReraise\": 54}',
'<δι>-8c9kz0hn@ReturnVoid+diy[90,82,83,88,37,91,87,326]{\"SklIce\": 5,\"SklProtect\": 24,\"SklMerge\": 4,\"SklZombie\": 18,\"SklClone\": 22,\"SklReraise\": 13,\"SklCounter\": 27,\"SklShadow\": 100}',
'syVS:et@Hell+diy[65,89,77,73,47,99,95,358]{\"SklReraise\": 21,\"SklClone\": 38,\"SklShadow\": 80,\"SklZombie\": 8,\"SklUpgrade\": 2}',
'魂魄妖梦 AKG1OENX@Squall+diy[63,94,78,76,42,86,97,343]{\"SklClone\": 31,\"SklHeal\": 3,\"SklThunder\": 1,\"SklShadow\": 96,\"SklHide\": 3,\"SklUpgrade\": 18}'
]   
} else if (team_type == 6) {
console.log("幻术评分已被移除，请统一使用人海评分");
        process.exit(0);  
} else if (team_type == 7) {
console.log("幻术配件评分已被移除，请统一使用人海配件评分");
        process.exit(0);  
} 

else
    {
        console.log("工具错误，请与开发者联系。错误信息: 组队人数错误");
        process.exit(0);
    }
    var sm;
    var cnt;
    var scr;
    
    //console.log('\x1b[31m'+'This is a red text with a yellow background.+\x1b[0m');
    //console.log(sieve);
    //console.log(sieve_screen);
    //console.log("12345");
    for (let lin of lines) {
        
        //if (verbose) console.log(`${lin}`);
        let line = lin.trim();
        
        if (line.trim() === "") {
            continue;
        }
        
        if (line.endsWith("\r")) {
            line = line.slice(0, -1);
        }
        
        if (line.endsWith("\n")) {
            line = line.slice(0, -1);
        }
        let all=[];
        for (let dy of duiyou)
        {
            var newpair;
            newpair=line+"++"+dy;
            sm = 0;
            cnt = 0;
            for (let cur of target) 
                {
                if (cur == newpair) {
                    continue;
                }
                if (
                    line.split("+")[0].trim()==cur.split("++")[0].trim() ||
                    dy.split("+")[0].trim()==cur.split("++")[0].trim() ||
                    line.split("+")[0].trim()==cur.split("++")[1].trim() ||
                    dy.split("+")[0].trim()==cur.split("++")[1].trim()
                ) 
                    continue;
                
                cnt += 1;
                var runs;
                runs = `!test!\n\n\n${newpair.replace("++","\n")}\n\n${cur.replace("++","\n")}`
                
                const result = await md5_module.win_rate(runs, acc * 100);
                sm += result.win_count / acc;

            }
            scr = (sm / cnt).toFixed(3);
            all.push(Number(scr));
            if (verbose && sm/cnt>=sieve_group) console.log('\x1b[90m'+`${line.split('+')[0]+'+'+dy.split('+')[0]}:平均胜率:${sm.toFixed(2)}/${cnt}= ${scr}%`+'\x1b[0m');

        }
        all.sort((a, b) => b - a);
        
        let topScores = all.slice(0, max_num).map(Number);
        let res = topScores.reduce((sum, val) => sum + val, 0);
        let scoreStr = topScores.map(x => x.toFixed(3)).join(' + ') + ' = ' + res.toFixed(3) + '%';

        if (res >= sieve_screen + 4) {
            console.log('\x1b[31m' + `${line.split('+')[0]} 评分: ${scoreStr}` + '\x1b[0m');
        } else if (res >= sieve_screen) {
            console.log(`${line.split('+')[0]} 评分: ${scoreStr}`);
        }

        if (res >= sieve) {
            fs.appendFileSync(output_file_path, `${res.toFixed(3)} ${line}\n`);
        }

    }
    
    //fs.appendFileSync(output_file_path, `done\n`);
}

main();

//fs.appendFileSync(output_file_path, `done\n`);
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import React, { useState } from 'react';
import { Alert, FlatList, KeyboardAvoidingView, Linking, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const NORMAL_CHARS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

// 20 robust styles mapping Array.from() ensures accurate character indexing, especially for unicode surrogate pairs
const STYLES = [
    { name: 'Cursive', chars: '𝓪𝓫𝓬𝓭𝓮𝓯𝓰𝓱𝓲𝓳𝓴𝓵𝓶𝓷𝓸𝓹𝓺𝓻𝓼𝓽𝓾𝓿𝔀𝔁𝔂𝔃𝓐𝓑𝓒𝓓𝓔𝓕𝓖𝓗𝓘𝓙𝓚𝓛𝓜𝓝𝓞𝓟𝓠𝓡𝓢𝓣𝓤𝓥𝓦𝓧𝓨𝓩' },
    { name: 'Gothic', chars: '𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ' },
    { name: 'Bold Serif', chars: '𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳𝐀𝐁𝐂𝐃𝐄𝐅𝐆𝐇𝐈𝐉𝐊𝐋𝐌𝐍𝐎𝐏𝐐𝐑𝐒𝐓𝐔𝐕𝐖𝐗𝐘𝐙' },
    { name: 'Double Struck', chars: '𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ' },
    { name: 'Monospace', chars: '𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉' },
    { name: 'Bubbles', chars: 'ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏ' },
    { name: 'Squares', chars: '🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉' },
    { name: 'Upside Down', chars: 'ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz∀ꓭƆꓷƎℲꓨHIſꓘꓶWNOꓒꓠꓤSꓕꓵΛMX⅄Z', reverse: true },
    { name: 'Bold Gothic', chars: '𝖆𝖇𝖈𝖉𝖊𝖋𝖌𝖍𝖎𝖏𝖐𝖑𝖒𝖓𝖔𝖕𝖖𝖗𝖘𝖙𝖚𝖛𝖜𝖝𝖞𝖟𝕬𝕭𝕮𝕯𝕰𝕱𝕲𝕳𝕴𝕵𝕶𝕷𝕸𝕹𝕺𝕻𝕼𝕽𝕾𝕿𝖀𝖁𝖂𝖃𝖄𝖅' },
    { name: 'Italic Serif', chars: '𝑎𝑏𝑐𝑑𝑒𝑓𝑔ℎ𝑖𝑗𝑘𝑙𝑚𝑛𝑜𝑝𝑞𝑟𝑠𝑡𝑢𝑣𝑤𝑥𝑦𝑧𝐴𝐵𝐶𝐷𝐸𝐹𝐺𝐻𝐼𝐽𝐾𝐿𝑀𝑁𝑂𝑃𝑄𝑅𝑆𝑇𝑈𝑉𝑊𝑋𝑌𝑍' },
    { name: 'Bold Italic', chars: '𝒂𝒃𝒄𝒅𝒆𝒇𝒈𝒉𝒊𝒋𝒌𝒍𝒎𝒏𝒐𝒑𝒒𝒓𝒔𝒕𝒖𝒗𝒘𝒙𝒚𝒛𝑨𝑩𝑪𝑫𝑬𝑭𝑮𝑯𝑰𝑱𝑲𝑳𝑴𝑵𝑶𝑷𝑸𝑹𝑺𝑻𝑼𝑽𝑾𝑿𝒀𝒁' },
    { name: 'Sans Serif', chars: '𝗮𝗯𝗰𝗱𝗲𝗳𝗴𝗵𝗶𝗷𝗸𝗹𝗺𝗻𝗼𝗽𝗾𝗿𝘀𝘁𝘂𝘃𝘄𝘅𝘆𝘇𝗔𝗕𝗖𝗗𝗘𝗙𝗚𝗛𝗜𝗝𝗞𝗟𝗠𝗡𝗢𝗣𝗤𝗥𝗦𝗧𝗨𝗩𝗪𝗫𝗬𝗭' },
    { name: 'Italic Sans', chars: '𝘢𝘣𝘤𝘥𝘦𝘧𝘨𝘩𝘪𝘫𝘬𝘭𝘮𝘯𝘰𝘱𝘲𝘳𝘴𝘵𝘶𝘷𝘸𝘹𝘺𝘻𝘈𝘉𝘊𝘋𝘌𝘍𝘎𝘏𝘐𝘑𝘒𝘓𝘔𝘕𝘖𝘗𝘘𝘙𝘚𝘛𝘜𝘝𝘞𝘟𝘠𝘡' },
    { name: 'Bold Italic Sans', chars: '𝙖𝙗𝙘𝙙𝙚𝙛𝙜𝙝𝙞𝙟𝙠𝙡𝙢𝙣𝙤𝙥𝙦𝙧𝙨𝙩𝙪𝙫𝙬𝙭𝙮𝙯𝘼𝘽𝘾𝘿𝙀𝙁𝙂𝙃𝙄𝙅𝙆𝙇𝙈𝙉𝙊𝙋𝙌𝙍𝙎𝙏𝙐𝙑𝙒𝙓𝙔𝙕' },
    { name: 'Small Caps', chars: 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘQʀꜱᴛᴜᴠᴡxʏᴢABCDEFGHIJKLMNOPQRSTUVWXYZ' },
    { name: 'Wide Text', chars: 'ａｂｃｄｅｆｇｈｉｊｋｌｍｎｏｐｑｒｓｔｕｖｗｘｙｚＡＢＣＤＥＦＧＨＩＪＫＬＭＮＯＰＱＲＳＴＵＶＷＸＹＺ' },
    { name: 'Strikethrough', chars: '', special: 'strikethrough' },
    { name: 'Underline', chars: '', special: 'underline' },
    { name: 'Slash Through', chars: '', special: 'slash' },
    { name: 'Greek', chars: 'αвcδεғgнιjκlмησpqяsтuνωxчzαвcδεғgнιjκlмησpqяsтuνωxчz' },
];

type TextStyleOption = {
    styleName: string;
    transformedText: string;
};

const generateStyles = (text: string): TextStyleOption[] => {
    if (!text) return [];

    return STYLES.map(style => {
        let chars = Array.from(text);

        if (style.reverse) {
            chars = chars.reverse();
        }

        let transformed = chars.map(char => {
            const idx = NORMAL_CHARS.indexOf(char);
            if (idx !== -1 && style.chars) {
                const mappingArr = Array.from(style.chars);
                return mappingArr[idx] || char;
            }
            return char;
        }).join('');

        if (style.special === 'strikethrough') {
            transformed = Array.from(transformed).map(c => c + '\u0336').join('');
        } else if (style.special === 'underline') {
            transformed = Array.from(transformed).map(c => c + '\u0332').join('');
        } else if (style.special === 'slash') {
            transformed = Array.from(transformed).map(c => c + '\u0338').join('');
        }

        return {
            styleName: style.name,
            transformedText: transformed,
        };
    });
};


export default function StylishTextScreen() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    const [inputText, setInputText] = useState('Stylish');

    const generatedStyles = generateStyles(inputText);

    const handleCopy = async (text: string) => {
        await Clipboard.setStringAsync(text);
    };

    const handleWhatsAppShare = (text: string) => {
        const url = `whatsapp://send?text=${encodeURIComponent(text)}`;
        Linking.canOpenURL(url).then(supported => {
            if (supported) {
                return Linking.openURL(url);
            } else {
                if (Platform.OS === 'web') {
                    return Linking.openURL(`https://wa.me/?text=${encodeURIComponent(text)}`);
                }
                Alert.alert('Error', 'WhatsApp is not installed on your device.');
            }
        }).catch(err => {
            console.error(err);
        });
    };

    const renderItem = ({ item }: { item: TextStyleOption }) => (
        <View style={[styles.resultCard, { backgroundColor: theme.card, shadowColor: theme.text }]}>
            <View style={styles.resultTextContainer}>
                <Text style={[styles.resultName, { color: theme.icon }]}>{item.styleName}</Text>
                <Text style={[styles.resultText, { color: theme.text }]} selectable>{item.transformedText || ' '}</Text>
            </View>
            <View style={styles.actions}>
                <TouchableOpacity style={styles.actionBtn} onPress={() => handleCopy(item.transformedText)}>
                    <MaterialCommunityIcons name="content-copy" size={24} color="#075E54" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionBtn} onPress={() => handleWhatsAppShare(item.transformedText)}>
                    <MaterialCommunityIcons name="whatsapp" size={26} color="#25D366" />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <KeyboardAvoidingView
            style={[styles.container, { backgroundColor: theme.background }]}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <View style={styles.header}>
                <Text style={[styles.label, { color: theme.text }]}>Enter Text Here</Text>
                <View style={[styles.inputContainer, { borderColor: theme.border, backgroundColor: theme.background }]}>
                    <TextInput
                        style={[styles.input, { color: theme.text }]}
                        placeholder="Type your message..."
                        placeholderTextColor={theme.icon}
                        value={inputText}
                        onChangeText={setInputText}
                    />
                </View>
            </View>

            <FlatList
                data={generatedStyles}
                keyExtractor={(item, index) => `${item.styleName}-${index}`}
                renderItem={renderItem}
                contentContainerStyle={styles.listContent}
                initialNumToRender={10}
                windowSize={5}
            />
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#00000010',
        backgroundColor: '#00000005',
        zIndex: 2,
    },
    listContent: {
        padding: 20,
        paddingBottom: 40,
    },
    label: {
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 8,
    },
    inputContainer: {
        borderWidth: 1,
        borderRadius: 12,
        overflow: 'hidden',
    },
    input: {
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: 16,
    },
    resultCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        borderRadius: 16,
        marginBottom: 16,
        elevation: 2,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
    },
    resultTextContainer: {
        flex: 1,
        marginRight: 12,
    },
    resultName: {
        fontSize: 12,
        marginBottom: 4,
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    resultText: {
        fontSize: 18,
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    actionBtn: {
        padding: 8,
        marginLeft: 4,
    }
});

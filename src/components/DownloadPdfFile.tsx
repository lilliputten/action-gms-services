import { Document, Font, Page, PDFDownloadLink, StyleSheet, Text, View } from '@react-pdf/renderer';

import { TDataItem } from '@/datasets/types';

// Font.register({ family: 'Roboto-Black', src: require('/static/fonts/roboto/Roboto-Black.ttf') });
// Font.register({ family: 'Roboto-BlackItalic', src: require('/static/fonts/roboto/Roboto-BlackItalic.ttf')});
Font.register({
  family: 'Roboto-Bold',
  src: require('/static/fonts/roboto/Roboto-Bold.ttf'),
});
// Font.register({ family: 'Roboto-BoldItalic', src: require('/static/fonts/roboto/Roboto-BoldItalic.ttf')});
// Font.register({ family: 'Roboto-Italic', src: require('/static/fonts/roboto/Roboto-Italic.ttf') });
// Font.register({ family: 'Roboto-Light', src: require('/static/fonts/roboto/Roboto-Light.ttf') });
// Font.register({ family: 'Roboto-LightItalic', src: require('/static/fonts/roboto/Roboto-LightItalic.ttf')});
// Font.register({ family: 'Roboto-Medium', src: require('/static/fonts/roboto/Roboto-Medium.ttf') });
// Font.register({ family: 'Roboto-MediumItalic', src: require('/static/fonts/roboto/Roboto-MediumItalic.ttf')});
Font.register({
  family: 'Roboto-Regular',
  src: require('/static/fonts/roboto/Roboto-Regular.ttf'),
});
// Font.register({ family: 'Roboto-Thin', src: require('/static/fonts/roboto/Roboto-Thin.ttf') });
// Font.register({ family: 'Roboto-ThinItalic', src: require('/static/fonts/roboto/Roboto-ThinItalic.ttf')});

const styles = StyleSheet.create({
  page: {
    padding: 40,
    paddingTop: 50,
    flexDirection: 'column',
    backgroundColor: '#fff',
    fontFamily: 'Roboto-Regular',
    fontSize: 12,
  },
  section: {
    // border: '1px solid red', // DEBUG
    padding: 5,
  },
  text: {
    padding: 5,
    paddingRight: 20,
  },
  textFirst: {
    fontFamily: 'Roboto-Bold',
  },
  textRegular: {
    // flexDirection: 'row',
  },
  textBullet: {
    display: 'flex',
    flexDirection: 'row',
  },
  bulletItem: {
    paddingHorizontal: 5,
  },
  bulletText: {
    flexGrow: 1,
  },
});

interface TDownloadPdfFileProps {
  header: string;
  data: TDataItem[];
}

const bulletPrefix = '· ';

function CreateDocument({ data }: TDownloadPdfFileProps) {
  const content = data
    .filter(({ isActive }) => isActive)
    .map((item, idx) => {
      const { strings: text } = item;

      const items = text.map((str, idx) => {
        let isBullet = false;
        if (str.startsWith(bulletPrefix)) {
          isBullet = true;
          str = str.substring(bulletPrefix.length);
        }
        const style = {
          // Create styles...
          ...styles.text,
          ...(!idx ? styles.textFirst : styles.textRegular),
          ...(isBullet ? styles.textBullet : null),
        };
        return (
          <View key={`item-${idx}`} style={style} wrap={false}>
            {isBullet && <Text style={styles.bulletItem}>{'\u2022'} </Text>}
            <Text style={styles.bulletText}>{str}</Text>
          </View>
        );
      });
      return (
        <View key={`item-${idx}`} style={styles.section} wrap={false}>
          {items}
        </View>
      );
    });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {content}
      </Page>
    </Document>
  );
}

export function DownloadPdfFile(props: TDownloadPdfFileProps) {
  const { header, data } = props;

  const hasActiveItems = !!data.filter(({ isActive }) => isActive).length;
  const fileName = header + '.pdf';

  const className = ['downloadButton', !hasActiveItems && 'disabled'].filter(Boolean).join(' ');

  return (
    <>
      {/*
      <button className="downloadButton">xxx</button>
      */}
      <PDFDownloadLink
        className={className}
        document={<CreateDocument {...props} />}
        fileName={fileName}
      >
        {({
          loading,
          // blob,
          // url,
          // error,
        }) => <span>Скачать PDF</span>}
      </PDFDownloadLink>
    </>
  );
}

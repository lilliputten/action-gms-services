import React from 'react';
import { Document, Font, Page, PDFDownloadLink, StyleSheet, Text, View } from '@react-pdf/renderer';
import classNames from 'classnames';

import { isDev } from '@/config';
import { TDataItem } from '@/datasets/types';

import pdfSvg from './assets/pdf.svg';
import spinnerSvg from './assets/spinner.svg';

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
  textHeader: {
    // fontFamily: 'Roboto-Bold',
    fontSize: 20,
  },
  textBold: {
    fontFamily: 'Roboto-Bold',
  },
  textRegular: {
    // flexDirection: 'row',
  },
  textFlow: {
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

// const bulletPrefix = '· ';
const bulletRegExp = /^([·-] )/;
const emphRegExp = /^(.+?:)/;

function CreateDocument({
  header,
  data,
  hasActiveItems,
}: TDownloadPdfFileProps & { hasActiveItems?: boolean }) {
  const mainContent = React.useMemo(() => {
    if (!hasActiveItems) {
      return null;
    }
    const headerStyle = {
      // Create header styles...
      ...styles.text,
      ...styles.textHeader,
    };
    const titleContent = (
      <View key="title" style={styles.section} wrap={false}>
        <Text style={headerStyle}>{header}</Text>
      </View>
    );
    return [titleContent].concat(
      data
        .filter(({ isActive }) => isActive)
        .map((item, idx) => {
          const { strings: text } = item;
          const items = text.map((str, idx) => {
            let isBullet = false;
            const bulletMatch = str.match(bulletRegExp);
            if (bulletMatch && bulletMatch[1]) {
              isBullet = true;
              str = str.substring(bulletMatch[1].length);
            }
            let emphPrefix: string | undefined;
            const emphMatch = str.match(emphRegExp);
            if (emphMatch) {
              emphPrefix = emphMatch[1];
              if (emphPrefix) {
                str = str.substring(emphPrefix.length);
              }
            }
            const style = {
              // Create styles...
              ...styles.text,
              // ...(!idx ? styles.textBold : styles.textRegular), // Emphase the first item
              ...(isBullet ? styles.textFlow : null),
            };
            return (
              <View key={`item-${idx}`} style={style} wrap={false}>
                {isBullet && <Text style={styles.bulletItem}>{'\u2022'} </Text>}
                <Text style={styles.bulletText}>
                  {!!emphPrefix && <Text style={styles.textBold}>{emphPrefix}</Text>}
                  {str}
                </Text>
              </View>
            );
          });
          return (
            <View key={`item-${idx}`} style={styles.section} wrap={false}>
              {items}
            </View>
          );
        }),
    );
  }, [data, hasActiveItems]);
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {mainContent}
      </Page>
    </Document>
  );
}

export function DownloadPdfFile(props: TDownloadPdfFileProps) {
  const { header, data } = props;

  const hasActiveItems = !!data.filter(({ isActive }) => isActive).length;
  const fileName = header + '.pdf';

  return (
    <PDFDownloadLink
      className={classNames(
        isDev && '__DownloadPdfFile', // DEBUG
        'downloadButton',
        !hasActiveItems && 'disabled',
      )}
      document={<CreateDocument hasActiveItems={hasActiveItems} {...props} />}
      fileName={fileName}
    >
      {({
        loading,
        // blob,
        // url,
        // error,
      }) => (
        <span className={classNames('button-content', loading && 'disabled loading')}>
          <span className="icon">
            <img className="download" src={pdfSvg} height="32" />
            <span className="loading">
              <img className="animation-spin" src={spinnerSvg} height="24" />
            </span>
          </span>
          <span className="text">Скачать</span>
        </span>
      )}
    </PDFDownloadLink>
  );
}

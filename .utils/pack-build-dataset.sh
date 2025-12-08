#!/bin/sh
# @desc Pack publish folder
# @changed 2025.11.08, 01:23

# If less than 2 args
if [ $# -lt 1 ]; then
  echo "Usage: $0 <DATASETS...>"
  exit 0
fi

DATASETS="$*"
echo "DATASETS: $DATASETS"

scriptsPath=$(dirname "$(echo "$0" | sed -e 's,\\,/,g')")
rootPath=`dirname "$scriptsPath"`
prjPath="$rootPath" # `pwd`

# Import config variables (expected variable `$BUILD_FOLDER`)...
test -f "$scriptsPath/config.sh" && . "$scriptsPath/config.sh"
test -f "$scriptsPath/config-local.sh" && . "$scriptsPath/config-local.sh"

# Check basic required variables...
test -f "$scriptsPath/config-check.sh" && . "$scriptsPath/config-check.sh"

PRJNAME=`git remote -v  | sed -rn '1s#.*/(.*)\.git.*#\1#p'`

VERSION_PATH="$rootPath/${VERSION_FILE}"
VERSION=`cat "$VERSION_PATH"`
# TIMESTAMP=`date -r "$VERSION_PATH" "+%Y.%m.%d %H:%M:%S %z"`
TIMETAG=`date -r "$VERSION_PATH" "+%y%m%d-%H%M"`

UPDATE_FILE() {
  DATASET="$1"
  FILE="$BUILD_FOLDER/index.html"
  if [ ! -f $FILE ]; then
    # echo "File $FILE doesn't exists"
    return
  fi
  # NAME="${FILE##*/}" # Exract extension
  # EXT="${NAME##*.}" # Exract extension
  echo "Updating file $NAME with $DATASET..."
  mv $FILE $FILE.bak || exit 1
  cat $FILE.bak \
    | sed "s/\(window.DATASET\s*=\s*\)\([\"']\)[^\"']*\2/\1\2$DATASET\2/" \
  > $FILE || exit 1
  rm $FILE.bak || exit 1
  echo "Updated"
}

ARCFOLDER="!ARC/${TIMETAG}"

mkdir -p "$ARCFOLDER"

for DATASET in $DATASETS; do
  echo "Processing dataset $DATASET..."
  ARCNAME="$PRJNAME-$DATASET-v.$VERSION-$TIMETAG.zip"

  echo "Pack publish folder '$BUILD_FOLDER' to archive '$ARCNAME'..."

  echo "$DATASET" > "$BUILD_FOLDER/dataset.txt"

  UPDATE_FILE $DATASET

  cd "$BUILD_FOLDER" && \
    pwd && \
    zip -r "../$ARCFOLDER/$ARCNAME" * -x "*_" -x "*.swp"
    cd .. && \
    echo OK
done


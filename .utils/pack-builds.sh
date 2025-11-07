#!/bin/sh
# @desc Pack publish folder
# @changed 2025.08.26, 16:09

DATASETS="employee-training medical-waste-and-sanitation medicines-and-medical-products"

scriptsPath=$(dirname "$(echo "$0" | sed -e 's,\\,/,g')")
rootPath=`dirname "$scriptsPath"`
prjPath="$rootPath" # `pwd`

. "$scriptsPath/pack-build-dataset.sh" $DATASETS

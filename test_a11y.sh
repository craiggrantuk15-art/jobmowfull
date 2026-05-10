#!/bin/bash
for file in pages/*.tsx components/*.tsx; do
  if grep -q "<button" "$file"; then
    awk '/<button/{flag=1; buf=""} flag{buf=buf $0 "\n"} /<\/button>/{if(flag){if(buf ~ /<[A-Z][a-zA-Z]* [^>]*size=[{]*[0-9]+[}]*[^>]*>/ && buf !~ /aria-label=/ && buf !~ /[a-zA-Z0-9]<\/button>/) print FILENAME ":" buf; flag=0; buf=""}}' "$file"
  fi
done

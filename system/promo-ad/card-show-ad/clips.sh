#!/bin/bash
# Cuts the clips for the digital card ad. use: clips.sh <folder with 187868194.mov and 681351272.mov> <coast ad master .mp4> <work dir>
# Adobe Stock free collection, 4K: 187868194 Golden Gate Bridge at sunset (the opening), 681351272 Malibu beach homes from above (daylight half).
set -e
D=$1;V="scale=-2:1920:flags=lanczos:out_range=tv";mkdir -p $3/ad $3/hook $3/surf
ffmpeg -nostdin -v error -y -ss 0.5 -i $2 -vf "scale=810:-2:flags=lanczos" -q:v 3 $3/ad/%04d.jpg &
ffmpeg -nostdin -v error -y -ss 9.2 -i $D/187868194.mov -fps_mode passthrough -frames:v 150 -vf "$V,crop=1080:1920:(iw-1080)*.63:0,eq=contrast=1.06:brightness=0.03:saturation=1.28:gamma=1.14" -pix_fmt yuvj420p -q:v 2 $3/hook/%04d.jpg &
ffmpeg -nostdin -v error -y -ss 1 -i $D/681351272.mov -fps_mode passthrough -frames:v 340 -vf "$V,crop=1080:1920:(iw-1080)*.47:0,eq=contrast=1.04:saturation=1.15" -pix_fmt yuvj420p -q:v 2 $3/surf/%04d.jpg & wait
# the wide shape has its own 1920 x 1080 frames
mkdir -p $3/hookw $3/surfw;V="scale=1920:1080:flags=lanczos:out_range=tv"
ffmpeg -nostdin -v error -y -ss 9.2 -i $D/187868194.mov -fps_mode passthrough -frames:v 150 -vf "$V,eq=contrast=1.06:brightness=0.03:saturation=1.28:gamma=1.14" -pix_fmt yuvj420p -q:v 2 $3/hookw/%04d.jpg &
ffmpeg -nostdin -v error -y -ss 1 -i $D/681351272.mov -fps_mode passthrough -frames:v 340 -vf "$V,eq=contrast=1.04:saturation=1.15" -pix_fmt yuvj420p -q:v 2 $3/surfw/%04d.jpg & wait

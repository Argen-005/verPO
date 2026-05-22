#!/bin/bash
grep -q "BUG_INTRODUCED" app.py && exit 1 || exit 0

import React, { useCallback, useMemo } from 'react';
import { PatchEvent, set, unset } from 'sanity';
import { Card, Text, TextArea, TextInput, Stack, Label } from '@sanity/ui';
import { STL, getRenderer, SanityTable } from 'structured-table';
import { ReactRenderer, TableInputProps } from './type';

const TableInput = React.forwardRef<HTMLTextAreaElement, TableInputProps>((props, ref) => {
    const { value, onChange, onFocus, onBlur, readOnly } = props;

    const stlString = value?.stlString ?? '';

    // Migration layer: use stlParsed JSON string if available (fast path),
    // otherwise parse stlString (for documents that predate this field).
    const tableData: SanityTable | null = useMemo(() => {
        try {
            if (value?.stlParsed) return JSON.parse(value.stlParsed) as SanityTable;
            if (!stlString) return null;
            return STL.parse(stlString);
        } catch (error) {
            console.error("STL Parsing Error:", error);
            return null;
        }
    }, [stlString, value?.stlParsed]);

    // Patch stlString AND stlParsed (JSON string) together on every keystroke.
    const handleTextChange = useCallback((event: React.ChangeEvent<HTMLTextAreaElement>) => {
        const nextValue = event.currentTarget.value;
        if (nextValue) {
            let parsedJson: string | undefined;
            try {
                parsedJson = JSON.stringify(STL.parse(nextValue));
            } catch {
                parsedJson = undefined;
            }
            onChange(PatchEvent.from([
                set(nextValue, ['stlString']),
                parsedJson ? set(parsedJson, ['stlParsed']) : unset(['stlParsed']),
            ]));
        } else {
            onChange(PatchEvent.from([unset(['stlString']), unset(['stlParsed'])]));
        }
    }, [onChange]);

    const hasContent = useMemo(() => {
        if (!tableData) return false;
        const hasHeader = (tableData.header?.cells?.length ?? 0) > 0;
        const hasBody = tableData.body?.length > 0;
        const hasFooter = (tableData.footer?.cells?.length ?? 0) > 0;
        return hasHeader || hasBody || hasFooter;
    }, [tableData]);

    const { Table } = getRenderer<ReactRenderer>("react");

    const handleCaptionChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const caption = e.currentTarget.value;
        onChange(caption
            ? PatchEvent.from(set(caption, ['caption']))
            : PatchEvent.from(unset(['caption']))
        );
    }, [onChange]);

    return (
        <Stack space={4}>
            {/* A. STL textarea */}
            <Card padding={0} border>
                <TextArea
                    ref={ref}
                    value={stlString}
                    onChange={handleTextChange}
                    onFocus={() => onFocus?.(['stlString'])}
                    onBlur={() => onBlur?.(['stlString'])}
                    readOnly={readOnly}
                    rows={10}
                    placeholder="[header]... | ... [body]... | ..."
                    style={{ fontFamily: 'monospace', fontSize: '0.9em' }}
                />
            </Card>

            {/* B. Live preview */}
            <Card padding={3} border tone="transparent" radius={2}>
                <Stack space={3}>
                    <Text size={1} weight="bold" muted>Live Preview</Text>
                    {hasContent && tableData ? (
                        <Table className="border" data={tableData} />
                    ) : (
                        <Text size={1} muted>
                            Start by defining a section (e.g. <code>[header]</code> or <code>[body]</code>) to see the preview.
                        </Text>
                    )}
                </Stack>
            </Card>

            {/* C. Caption — rendered directly; avoids renderField internals */}
            <Stack space={2}>
                <Label size={1}>Caption</Label>
                <TextInput
                    value={value?.caption ?? ''}
                    onChange={handleCaptionChange}
                    onFocus={() => onFocus?.(['caption'])}
                    onBlur={() => onBlur?.(['caption'])}
                    readOnly={readOnly}
                    placeholder="Enter table caption..."
                />
            </Stack>
        </Stack>
    );
});

export default TableInput;

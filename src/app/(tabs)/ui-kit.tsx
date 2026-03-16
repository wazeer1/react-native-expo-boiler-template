import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TextInput, TouchableOpacity, LayoutAnimation, Platform, UIManager } from 'react-native';
import { useForm } from 'react-hook-form';
import { Typography } from '../../components/ui/Typography';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { ControlledInput } from '../../components/ui/ControlledInput';
import { Palette } from '../../constants/Colors';
import { useThemeColor } from '../../hooks/useThemeColor';
import { Spacing as LayoutSpacing } from '../../constants/Spacing';
import { Search, ChevronRight, ChevronDown } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const UI_SECTIONS = [
  {
    title: 'Design Tokens',
    items: [
      { id: 'colors', name: 'Color Palette', description: 'Primary, secondary, and utility colors' }, 
      { id: 'typography', name: 'Typography Scale', description: 'Fonts, headings, and body styles' }
    ]
  },
  {
    title: 'Atoms',
    items: [
      { id: 'btn', name: 'Buttons', description: 'Action triggers and links' }, 
      { id: 'input', name: 'Inputs', description: 'Text fields, toggles, and forms' }, 
      { id: 'card', name: 'Cards', description: 'Containers for related content' }
    ]
  },
  {
    title: 'Molecules',
    items: [
      { id: 'form', name: 'Form Groups', description: 'Complex inputs with validation' }, 
      { id: 'list', name: 'List Items', description: 'Row components for flat lists' }
    ]
  }
];

const ColorPalettePreview = () => {
  const themeColors = useThemeColor();
  return (
    <View style={styles.previewContainer}>
      <Typography variant="h3" style={styles.previewTitle}>Brand Colors</Typography>
      <View style={styles.colorGrid}>
        {['primary', 'primaryLight', 'secondary', 'accent'].map(colorKey => (
          <View key={colorKey} style={styles.colorSwatchContainer}>
             {/* @ts-ignore */}
            <View style={[styles.colorSwatch, { backgroundColor: Palette[colorKey] }]} />
            <Typography variant="caption" color="muted" style={{ textAlign: 'center', marginTop: 4 }}>{colorKey}</Typography>
          </View>
        ))}
      </View>
      <Typography variant="h3" style={[styles.previewTitle, { marginTop: LayoutSpacing.lg }]}>Semantic Colors</Typography>
      <View style={styles.colorGrid}>
        {['success', 'warning', 'error', 'info'].map(colorKey => (
          <View key={colorKey} style={styles.colorSwatchContainer}>
             {/* @ts-ignore */}
            <View style={[styles.colorSwatch, { backgroundColor: Palette[colorKey] }]} />
            <Typography variant="caption" color="muted" style={{ textAlign: 'center', marginTop: 4 }}>{colorKey}</Typography>
          </View>
        ))}
      </View>
      <Typography variant="h3" style={[styles.previewTitle, { marginTop: LayoutSpacing.lg }]}>Theme Backgrounds</Typography>
      <View style={styles.colorGrid}>
        <View style={styles.colorSwatchContainer}>
          <View style={[styles.colorSwatch, { backgroundColor: themeColors.background, borderWidth: 1, borderColor: themeColors.border }]} />
          <Typography variant="caption" color="muted" style={{ textAlign: 'center', marginTop: 4 }}>background</Typography>
        </View>
        <View style={styles.colorSwatchContainer}>
          <View style={[styles.colorSwatch, { backgroundColor: themeColors.surface, borderWidth: 1, borderColor: themeColors.border }]} />
          <Typography variant="caption" color="muted" style={{ textAlign: 'center', marginTop: 4 }}>surface</Typography>
        </View>
      </View>
    </View>
  );
};

const TypographyPreview = () => (
  <View style={styles.previewContainer}>
    {['display', 'h1', 'h2', 'h3', 'body', 'caption', 'button'].map(variant => (
      <View key={variant} style={styles.typographyRow}>
        <Typography variant="caption" color="muted" style={{ width: 80 }}>{variant}</Typography>
        {/* @ts-ignore */}
        <Typography variant={variant}>Preview Text {variant}</Typography>
      </View>
    ))}
  </View>
);

const ButtonsPreview = () => (
  <View style={styles.previewContainer}>
    <View style={styles.buttonRow}>
      <Button title="Solid Button" variant="solid" />
    </View>
    <View style={styles.buttonRow}>
      <Button title="Outline Button" variant="outline" />
    </View>
    <View style={styles.buttonRow}>
      <Button title="Ghost Button" variant="ghost" />
    </View>
    <View style={styles.buttonRow}>
      <Button title="Icon Only" variant="icon-only" icon={<Search color="#FFF" size={20} />} />
    </View>
    <View style={styles.buttonRow}>
      <Button title="Loading State" loading />
    </View>
    <View style={styles.buttonRow}>
      <Button title="Disabled State" disabled />
    </View>
  </View>
);

const InputsPreview = () => {
  const { control } = useForm();
  return (
    <View style={styles.previewContainer}>
      <ControlledInput 
        control={control} 
        name="sample1" 
        label="Standard Input" 
        placeholder="Enter text here..." 
      />
      <ControlledInput 
        control={control} 
        name="sample2" 
        label="Error State Required" 
        placeholder="Invalid input..." 
        error="This field is strongly required according to validation" 
      />
    </View>
  );
};

const CardsPreview = () => (
  <View style={styles.previewContainer}>
    <Card elevation={1} style={{ marginBottom: LayoutSpacing.md }}>
      <Typography variant="h3">Low Elevation Card (1)</Typography>
      <Typography variant="body" color="muted">Often used for list items or simple grid elements to separate content cleanly from the background.</Typography>
    </Card>
    <Card elevation={4}>
      <Typography variant="h3">High Elevation Card (4)</Typography>
      <Typography variant="body" color="muted">Provides more depth, usually for emphasized content or small popups.</Typography>
    </Card>
  </View>
);

const FormGroupsPreview = () => {
  const { control } = useForm();
  return (
    <View style={styles.previewContainer}>
      <Card>
        <Typography variant="h3" style={{ marginBottom: LayoutSpacing.md }}>Login Form Example</Typography>
        <ControlledInput control={control} name="email" label="Email Address" placeholder="hello@grand.com" />
        <ControlledInput control={control} name="password" label="Password" placeholder="***" secureTextEntry />
        <Button title="Sign In" className="mt-2" />
      </Card>
    </View>
  );
};

const ListItemsPreview = () => {
  const themeColors = useThemeColor();
  return (
    <View style={styles.previewContainer}>
      <Card noPadding>
        <View style={{ padding: LayoutSpacing.md, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: themeColors.border }}>
          <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: themeColors.primary, marginRight: LayoutSpacing.md, justifyContent: 'center', alignItems: 'center' }}>
            <Typography variant="caption" style={{ color: themeColors.textOnPrimary, fontWeight: 'bold' }}>JD</Typography>
          </View>
          <View>
            <Typography variant="body" weight="bold">John Doe</Typography>
            <Typography variant="caption" color="muted">Software Engineer</Typography>
          </View>
        </View>
        <View style={{ padding: LayoutSpacing.md, flexDirection: 'row', alignItems: 'center' }}>
          <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: themeColors.secondary, marginRight: LayoutSpacing.md, justifyContent: 'center', alignItems: 'center' }}>
            <Typography variant="caption" style={{ color: themeColors.textOnPrimary, fontWeight: 'bold' }}>JS</Typography>
          </View>
          <View>
            <Typography variant="body" weight="bold">Jane Smith</Typography>
            <Typography variant="caption" color="muted">Product Manager</Typography>
          </View>
        </View>
      </Card>
    </View>
  );
};

const renderPreviewContent = (id: string) => {
  switch(id) {
    case 'colors': return <ColorPalettePreview />;
    case 'typography': return <TypographyPreview />;
    case 'btn': return <ButtonsPreview />;
    case 'input': return <InputsPreview />;
    case 'card': return <CardsPreview />;
    case 'form': return <FormGroupsPreview />;
    case 'list': return <ListItemsPreview />;
    default: return <Typography variant="caption" color="muted">Content inside here.</Typography>;
  }
}

export default function UIKitExplorerScreen() {
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const themeColors = useThemeColor();

  const toggleExpand = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedId(prev => prev === id ? null : id);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* Header with Search */}
      <View style={[styles.header, { backgroundColor: themeColors.surface }]}>
        <Typography variant="h1" style={{ marginBottom: LayoutSpacing.xs }}>UI Library</Typography>
        <Typography variant="body" color="muted" style={{ marginBottom: LayoutSpacing.md }}>
          Explore the design system and interactive components.
        </Typography>
        <View style={[styles.searchContainer, { backgroundColor: themeColors.inputBackground }]}>
          {/* @ts-ignore */}
          <Search color={themeColors.textMuted as string} size={20} />
          <TextInput 
            placeholder="Search components..." 
            style={[styles.searchInput, { color: themeColors.text }]}
            value={search}
            onChangeText={setSearch}
            placeholderTextColor={themeColors.textMuted}
          />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {UI_SECTIONS.map((section) => {
          // Check if any items in this section match search
          const filteredItems = section.items.filter(i => i.name.toLowerCase().includes(search.toLowerCase()) || i.description.toLowerCase().includes(search.toLowerCase()));
          
          if (filteredItems.length === 0) return null;

          return (
            <View key={section.title} style={styles.section}>
              <Typography variant="h2" style={[styles.sectionTitle, { color: themeColors.primary }]}>{section.title}</Typography>
              
              {filteredItems.map((item) => {
                const isExpanded = expandedId === item.id;
                
                return (
                  <View key={item.id}>
                    <TouchableOpacity 
                      style={[styles.listItem, { borderBottomColor: themeColors.border, borderBottomWidth: isExpanded ? 0 : StyleSheet.hairlineWidth }]} 
                      activeOpacity={0.7}
                      onPress={() => toggleExpand(item.id)}
                    >
                      <View style={styles.listItemContent}>
                        <View style={[styles.iconContainer, { backgroundColor: themeColors.primary }]}>
                          <Typography variant="body" color="default" style={{ color: themeColors.textOnPrimary, fontSize: 12, fontWeight: 'bold' }}>
                            {item.id.substring(0,2).toUpperCase()}
                          </Typography>
                        </View>
                        <View style={styles.listItemText}>
                          <Typography variant="body" weight="bold">{item.name}</Typography>
                          <Typography variant="caption" color="muted">{item.description}</Typography>
                        </View>
                      </View>
                      {/* @ts-ignore */}
                      {isExpanded ? <ChevronDown color={themeColors.textMuted as string} size={20} /> : <ChevronRight color={themeColors.textMuted as string} size={20} />}
                    </TouchableOpacity>
                    
                    {isExpanded && (
                      <View style={[styles.expandedContent, { borderBottomColor: themeColors.border }]}>
                        {renderPreviewContent(item.id)}
                      </View>
                    )}
                  </View>
                );
              })}
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: LayoutSpacing.md,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: LayoutSpacing.md,
    paddingVertical: LayoutSpacing.sm,
    borderRadius: 9999,
  },
  searchInput: {
    flex: 1,
    marginLeft: LayoutSpacing.sm,
  },
  content: {
    paddingHorizontal: LayoutSpacing.md,
    paddingBottom: LayoutSpacing.xl,
  },
  section: {
    marginBottom: LayoutSpacing.xl,
  },
  sectionTitle: {
    marginBottom: LayoutSpacing.md,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: LayoutSpacing.md,
  },
  listItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: LayoutSpacing.md,
  },
  listItemText: {
    flex: 1,
    paddingRight: LayoutSpacing.sm,
  },
  expandedContent: {
    paddingBottom: LayoutSpacing.lg,
    paddingTop: LayoutSpacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  previewContainer: {
    paddingTop: LayoutSpacing.sm,
  },
  previewTitle: {
    marginBottom: LayoutSpacing.md,
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -LayoutSpacing.xs,
  },
  colorSwatchContainer: {
    width: '25%',
    padding: LayoutSpacing.xs,
    alignItems: 'center',
  },
  colorSwatch: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 12,
  },
  typographyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: LayoutSpacing.md,
  },
  buttonRow: {
    marginBottom: LayoutSpacing.md,
    alignItems: 'flex-start',
  },
});
